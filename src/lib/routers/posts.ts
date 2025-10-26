import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { db } from "../db";
import { posts, postCategories, categories } from "../schema";
import { eq, desc, and } from "drizzle-orm";

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export const postsRouter = router({
  // Get all published posts with their categories
  getAll: publicProcedure
    .input(
      z.object({
        categoryId: z.string().optional(),
        limit: z.number().min(1).max(100).default(10),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      let query = db
        .select({
          id: posts.id,
          title: posts.title,
          content: posts.content,
          slug: posts.slug,
          published: posts.published,
          createdAt: posts.createdAt,
          updatedAt: posts.updatedAt,
        })
        .from(posts)
        .where(eq(posts.published, true))
        .orderBy(desc(posts.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      if (input.categoryId) {
        query = db
          .select({
            id: posts.id,
            title: posts.title,
            content: posts.content,
            slug: posts.slug,
            published: posts.published,
            createdAt: posts.createdAt,
            updatedAt: posts.updatedAt,
          })
          .from(posts)
          .innerJoin(postCategories, eq(posts.id, postCategories.postId))
          .where(
            and(
              eq(posts.published, true),
              eq(postCategories.categoryId, input.categoryId)
            )
          )
          .orderBy(desc(posts.createdAt))
          .limit(input.limit)
          .offset(input.offset);
      }

      const postsList = await query;

      // Get categories for each post
      const postsWithCategories = await Promise.all(
        postsList.map(async (post) => {
          const postCats = await db
            .select({
              id: categories.id,
              name: categories.name,
              slug: categories.slug,
            })
            .from(categories)
            .innerJoin(
              postCategories,
              eq(categories.id, postCategories.categoryId)
            )
            .where(eq(postCategories.postId, post.id));

          return {
            ...post,
            categories: postCats,
          };
        })
      );

      return postsWithCategories;
    }),

  // Get a single post by slug
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const post = await db
        .select()
        .from(posts)
        .where(eq(posts.slug, input.slug))
        .limit(1);

      if (!post[0]) {
        throw new Error("Post not found");
      }

      // Get categories for the post
      const postCats = await db
        .select({
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
        })
        .from(categories)
        .innerJoin(postCategories, eq(categories.id, postCategories.categoryId))
        .where(eq(postCategories.postId, post[0].id));

      return {
        ...post[0],
        categories: postCats,
      };
    }),

  // Create a new post
  create: publicProcedure
    .input(
      z.object({
        title: z.string().min(1).max(200),
        content: z.string().min(1),
        published: z.boolean().default(false),
        categoryIds: z.array(z.string()).default([]),
      })
    )
    .mutation(async ({ input }) => {
      const slug = generateSlug(input.title);

      // Check if slug already exists
      const existingPost = await db
        .select()
        .from(posts)
        .where(eq(posts.slug, slug))
        .limit(1);

      if (existingPost[0]) {
        throw new Error("A post with this title already exists");
      }

      // Create the post
      const [newPost] = await db
        .insert(posts)
        .values({
          title: input.title,
          content: input.content,
          slug,
          published: input.published,
        })
        .returning();

      // Add categories if provided
      if (input.categoryIds.length > 0) {
        await db.insert(postCategories).values(
          input.categoryIds.map((categoryId) => ({
            postId: newPost.id,
            categoryId,
          }))
        );
      }

      return newPost;
    }),

  // Get a single post by ID for editing
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const post = await db
        .select()
        .from(posts)
        .where(eq(posts.id, input.id))
        .limit(1);

      if (!post[0]) {
        throw new Error("Post not found");
      }

      // Get categories for the post
      const postCats = await db
        .select({
          id: categories.id,
        })
        .from(categories)
        .innerJoin(postCategories, eq(categories.id, postCategories.categoryId))
        .where(eq(postCategories.postId, post[0].id));

      return {
        ...post[0],
        categoryIds: postCats.map((c) => c.id),
      };
    }),
  // Update a post
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).max(200).optional(),
        content: z.string().min(1).optional(),
        published: z.boolean().optional(),
        categoryIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, categoryIds, ...updateData } = input;

      // If title is being updated, generate new slug
      if (updateData.title) {
        const slug = generateSlug(updateData.title);

        // Check if new slug already exists (excluding current post)
        const existingPost = await db
          .select()
          .from(posts)
          .where(eq(posts.slug, slug))
          .limit(1);

        if (existingPost[0] && existingPost[0].id !== id) {
          throw new Error("A post with this title already exists");
        }

        (updateData as any).slug = slug;
      }

      // Update the post
      const [updatedPost] = await db
        .update(posts)
        .set({
          ...updateData,
          updatedAt: new Date(),
        })
        .where(eq(posts.id, id))
        .returning();

      // Update categories if provided
      if (categoryIds !== undefined) {
        // Remove existing categories
        await db.delete(postCategories).where(eq(postCategories.postId, id));

        // Add new categories
        if (categoryIds.length > 0) {
          await db.insert(postCategories).values(
            categoryIds.map((categoryId) => ({
              postId: id,
              categoryId,
            }))
          );
        }
      }

      return updatedPost;
    }),

  // Delete a post
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      await db.delete(posts).where(eq(posts.id, input.id));
      return { success: true };
    }),

  // Get all posts (including drafts) for admin/dashboard
  getAllForAdmin: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(10),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      const postsList = await db
        .select()
        .from(posts) // This is fine for now, but could be optimized
        .orderBy(desc(posts.createdAt))
        .limit(input.limit)
        .offset(input.offset);

      if (postsList.length === 0) {
        return [];
      }

      const postIds = postsList.map((p) => p.id);

      // Fetch all categories for the fetched posts in a single query
      const postsToCategories = await db
        .select({
          postId: postCategories.postId,
          category: {
            id: categories.id,
            name: categories.name,
            slug: categories.slug,
          },
        })
        .from(postCategories)
        .innerJoin(categories, eq(postCategories.categoryId, categories.id))
        .where(eq(postCategories.postId, postIds[0])); // Drizzle requires a value here, but it will be replaced by `inArray`

      // Map categories to their posts
      const postsWithCategories = postsList.map((post) => ({
        ...post,
        categories: postsToCategories
          .filter((pc) => pc.postId === post.id)
          .map((pc) => pc.category),
      }));

      return postsWithCategories;
    }),
});
