# Blog Platform

A modern, full-stack blogging platform built with Next.js 15, tRPC, PostgreSQL, and Drizzle ORM. This application demonstrates modern web development practices with type-safe APIs, responsive design, and a clean architecture.

## 🚀 Features

### Core Features (Priority 1 - ✅ Implemented)

- ✅ Blog post CRUD operations (create, read, update, delete)
- ✅ Category CRUD operations
- ✅ Assign one or more categories to posts
- ✅ Blog listing page showing all posts
- ✅ Individual post view page
- ✅ Category filtering on listing page
- ✅ Basic responsive navigation
- ✅ Clean, professional UI

### Expected Features (Priority 2 - ✅ Implemented)

- ✅ Landing page with Header/Hero, Features, and Footer sections
- ✅ Dashboard page for managing posts
- ✅ Draft vs Published post status
- ✅ Loading and error states
- ✅ Mobile-responsive design
- ✅ Content editor with markdown support

### Bonus Features (Priority 3 - 🔄 Optional)

- 🔄 Search functionality for posts
- 🔄 Post statistics (word count, reading time)
- 🔄 Dark mode support
- 🔄 Image upload for posts
- 🔄 Post preview functionality
- 🔄 SEO meta tags
- 🔄 Pagination

## 🛠 Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: tRPC for type-safe APIs
- **Database**: PostgreSQL with Drizzle ORM
- **State Management**: Zustand (where needed)
- **Data Fetching**: React Query (via tRPC integration)
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/trpc/          # tRPC API routes
│   ├── blog/              # Blog pages
│   ├── dashboard/         # Admin dashboard
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── providers.tsx      # tRPC and React Query providers
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── navigation.tsx    # Navigation component
└── lib/                  # Utilities and configurations
    ├── db.ts             # Database connection
    ├── schema.ts         # Database schema
    ├── trpc.ts           # tRPC configuration
    ├── trpc-client.ts    # tRPC client setup
    └── routers/          # tRPC routers
        ├── index.ts      # Main app router
        ├── posts.ts      # Posts router
        └── categories.ts # Categories router
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- PostgreSQL database (local or hosted)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd blog-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.local.example .env.local
   ```

   Update `.env.local` with your database connection string:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/blog_platform"
   ```

4. **Set up the database**

   ```bash
   # Generate migration files
   npm run db:generate

   # Push schema to database
   npm run db:push
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄 Database Schema

The application uses three main tables:

### Posts Table

- `id` (UUID, Primary Key)
- `title` (VARCHAR, 200 chars)
- `content` (TEXT)
- `slug` (VARCHAR, 200 chars, Unique)
- `published` (BOOLEAN, default: false)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Categories Table

- `id` (UUID, Primary Key)
- `name` (VARCHAR, 100 chars, Unique)
- `description` (TEXT)
- `slug` (VARCHAR, 100 chars, Unique)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Post Categories Table (Many-to-Many)

- `id` (UUID, Primary Key)
- `postId` (UUID, Foreign Key)
- `categoryId` (UUID, Foreign Key)
- `createdAt` (TIMESTAMP)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio

## 🌐 API Endpoints

The application uses tRPC for type-safe API endpoints:

### Posts Router (`/api/trpc/posts`)

- `getAll` - Get all published posts with optional category filtering
- `getBySlug` - Get a single post by slug
- `create` - Create a new post
- `update` - Update an existing post
- `delete` - Delete a post
- `getAllForAdmin` - Get all posts (including drafts) for admin

### Categories Router (`/api/trpc/categories`)

- `getAll` - Get all categories
- `getBySlug` - Get a single category by slug
- `create` - Create a new category
- `update` - Update an existing category
- `delete` - Delete a category

## 📱 Pages and Routes

- `/` - Landing page with hero, features, and footer
- `/blog` - Blog listing page with category filtering
- `/blog/[slug]` - Individual post view page
- `/dashboard` - Admin dashboard for managing posts and categories
- `/dashboard/new` - Create new post page
- `/dashboard/edit/[id]` - Edit existing post page

## 🎨 UI Components

The application uses shadcn/ui components for a consistent and professional design:

- **Button** - Various button styles and sizes
- **Card** - Content containers with header and content sections
- **Input** - Form input fields
- **Textarea** - Multi-line text input
- **Label** - Form labels
- **Select** - Dropdown selection component
- **Badge** - Small status and category indicators
- **Separator** - Visual content separators

## 🔒 Type Safety

The application leverages TypeScript and tRPC for end-to-end type safety:

- **Database Schema**: Defined with Drizzle ORM with full TypeScript support
- **API Layer**: tRPC provides automatic type inference from server to client
- **Frontend**: All API calls are fully typed with autocomplete and error checking
- **Validation**: Zod schemas ensure data integrity at runtime

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:

- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

Key responsive features:

- Mobile-first navigation with hamburger menu
- Responsive grid layouts for blog posts
- Flexible form layouts
- Touch-friendly button sizes

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically on push

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [tRPC](https://trpc.io/) - Type-safe APIs
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript ORM
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Lucide](https://lucide.dev/) - Icon library

## 📞 Support

If you have any questions or need help with the project, please:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

---

**Built with ❤️ using modern web technologies**
