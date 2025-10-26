import postgres from "postgres";
import { config } from "dotenv";
import { resolve } from "path";

// Load environment variables
config({ path: resolve(process.cwd(), ".env") });

const connectionString = process.env.DATABASE_URL!;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

console.log("Connecting to database...");

async function resetDatabase() {
  const sql = postgres(connectionString, { prepare: false });

  try {
    console.log("Dropping existing tables...");
    
    // Drop tables in correct order (respecting foreign key constraints)
    await sql`DROP TABLE IF EXISTS post_categories CASCADE`;
    await sql`DROP TABLE IF EXISTS posts CASCADE`;
    await sql`DROP TABLE IF EXISTS categories CASCADE`;
    
    console.log("Tables dropped successfully!");
    
    console.log("Creating tables...");
    
    // Create categories table
    await sql`
      CREATE TABLE categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        slug VARCHAR(100) NOT NULL UNIQUE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    
    // Create posts table
    await sql`
      CREATE TABLE posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(200) NOT NULL,
        content TEXT NOT NULL,
        slug VARCHAR(200) NOT NULL UNIQUE,
        published BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    
    // Create post_categories junction table
    await sql`
      CREATE TABLE post_categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
        category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    
    console.log("Tables created successfully!");
    
  } catch (error) {
    console.error("Error resetting database:", error);
    throw error;
  } finally {
    await sql.end();
  }
}

resetDatabase()
  .then(() => {
    console.log("Database reset complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to reset database:", error);
    process.exit(1);
  });