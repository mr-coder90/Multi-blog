import { db } from "./db";
import { posts, categories, postCategories } from "./schema";

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    // Create sample categories
    const [techCategory, lifestyleCategory, tutorialCategory] = await db
      .insert(categories)
      .values([
        {
          name: "Technology",
          description:
            "Posts about technology, programming, and software development",
          slug: "technology",
        },
        {
          name: "Lifestyle",
          description:
            "Posts about lifestyle, productivity, and personal development",
          slug: "lifestyle",
        },
        {
          name: "Tutorials",
          description: "Step-by-step guides and tutorials",
          slug: "tutorials",
        },
      ])
      .returning();

    console.log("✅ Created categories");

    // Create sample posts
    const [post1, post2, post3, post4] = await db
      .insert(posts)
      .values([
        {
          title: "Getting Started with Next.js 15",
          content: `# Getting Started with Next.js 15

Next.js 15 brings exciting new features and improvements to the React framework. In this post, we'll explore the key updates and how to get started.

## What's New in Next.js 15

### App Router Improvements
The App Router has received significant enhancements, making it more stable and feature-rich.

### Performance Optimizations
- Faster build times
- Improved runtime performance
- Better caching strategies

## Getting Started

To create a new Next.js 15 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will create a new project with all the latest features enabled.

## Conclusion

Next.js 15 is a significant step forward for React development. The improvements in performance and developer experience make it an excellent choice for your next project.`,
          slug: "getting-started-with-nextjs-15",
          published: true,
        },
        {
          title: "Building Responsive Web Applications",
          content: `# Building Responsive Web Applications

Responsive design is crucial for modern web applications. In this guide, we'll cover the essential principles and techniques.

## Mobile-First Approach

Start with mobile devices and progressively enhance for larger screens. This ensures your application works well on all devices.

## CSS Grid and Flexbox

These modern CSS layout methods provide powerful tools for creating responsive designs:

- **CSS Grid**: Perfect for two-dimensional layouts
- **Flexbox**: Ideal for one-dimensional layouts

## Testing on Multiple Devices

Always test your responsive design on:
- Mobile phones
- Tablets
- Desktop computers
- Different screen orientations

## Conclusion

Responsive design is not optional in today's web development landscape. By following these principles, you'll create applications that work beautifully on all devices.`,
          slug: "building-responsive-web-applications",
          published: true,
        },
        {
          title: "The Art of Productivity",
          content: `# The Art of Productivity

Productivity isn't about doing more—it's about doing the right things efficiently. Here are some strategies that have helped me improve my productivity.

## Time Management

### The Pomodoro Technique
Work in focused 25-minute intervals followed by short breaks. This helps maintain concentration and prevents burnout.

### Prioritization
Use the Eisenhower Matrix to categorize tasks:
- Urgent and Important
- Important but Not Urgent
- Urgent but Not Important
- Neither Urgent nor Important

## Environment Setup

Your workspace significantly impacts your productivity:
- Keep it clean and organized
- Minimize distractions
- Use tools that enhance your workflow

## Conclusion

Productivity is a skill that can be developed. Start with small changes and gradually build better habits. Remember, the goal is sustainable productivity, not burnout.`,
          slug: "the-art-of-productivity",
          published: true,
        },
        {
          title: "Understanding TypeScript Generics",
          content: `# Understanding TypeScript Generics

TypeScript generics allow you to create reusable components that work with multiple types. This is a powerful feature that enhances type safety and code reusability.

## What are Generics?

Generics are a way to create components that can work with a variety of types rather than a single one. They allow you to write flexible and reusable code.

## Basic Generic Function

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

## Generic Interfaces

\`\`\`typescript
interface GenericResponse<T> {
  data: T;
  status: number;
  message: string;
}
\`\`\`

## Generic Classes

\`\`\`typescript
class GenericRepository<T> {
  private items: T[] = [];
  
  add(item: T): void {
    this.items.push(item);
  }
  
  getAll(): T[] {
    return this.items;
  }
}
\`\`\`

## Conclusion

Generics are a powerful feature in TypeScript that help create more flexible and reusable code. Start with simple examples and gradually work your way up to more complex use cases.`,
          slug: "understanding-typescript-generics",
          published: false, // This is a draft
        },
      ])
      .returning();

    console.log("✅ Created posts");

    // Create post-category relationships
    await db.insert(postCategories).values([
      { postId: post1.id, categoryId: techCategory.id },
      { postId: post1.id, categoryId: tutorialCategory.id },
      { postId: post2.id, categoryId: techCategory.id },
      { postId: post2.id, categoryId: tutorialCategory.id },
      { postId: post3.id, categoryId: lifestyleCategory.id },
      { postId: post4.id, categoryId: techCategory.id },
      { postId: post4.id, categoryId: tutorialCategory.id },
    ]);

    console.log("✅ Created post-category relationships");

    console.log("🎉 Database seeded successfully!");
    console.log("\nSample data created:");
    console.log("- 3 categories: Technology, Lifestyle, Tutorials");
    console.log("- 4 posts (3 published, 1 draft)");
    console.log("- Post-category relationships");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run the seed function if this file is executed directly
if (require.main === module) {
  seed()
    .then(() => {
      console.log("✅ Seed completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Seed failed:", error);
      process.exit(1);
    });
}

export { seed };
