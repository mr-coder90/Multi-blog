import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { db } from "../db";
import { categories } from "../schema";
import { eq, desc } from "drizzle-orm";

// Helper function to generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export const categoriesRouter = router({
  // Get all categories
  getAll: publicProcedure.query(async () => {
    return await db
      .select()
      .from(categories)
      .orderBy(desc(categories.createdAt));
  }),

  // Get a single category by slug
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, input.slug))
        .limit(1);

      if (!category[0]) {
        throw new Error("Category not found");
      }

      return category[0];
    }),

  // Create a new category
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const slug = generateSlug(input.name);

      // Check if slug already exists
      const existingCategory = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, slug))
        .limit(1);

      if (existingCategory[0]) {
        throw new Error("A category with this name already exists");
      }

      const [newCategory] = await db
        .insert(categories)
        .values({
          name: input.name,
          description: input.description,
          slug,
        })
        .returning();

      return newCategory;
    }),

  // Update a category
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(100).optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...updateData } = input;

      // If name is being updated, generate new slug
      if (updateData.name) {
        const slug = generateSlug(updateData.name);

        // Check if new slug already exists (excluding current category)
        const existingCategory = await db
          .select()
          .from(categories)
          .where(eq(categories.slug, slug))
          .limit(1);

        if (existingCategory[0] && existingCategory[0].id !== id) {
          throw new Error("A category with this name already exists");
        }

        (updateData as any).slug = slug;
      }

      const [updatedCategory] = await db
        .update(categories)
        .set({
          ...updateData,
          updatedAt: new Date(),
        })
        .where(eq(categories.id, id))
        .returning();

      return updatedCategory;
    }),

  // Delete a category
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      await db.delete(categories).where(eq(categories.id, input.id));
      return { success: true };
    }),
});
