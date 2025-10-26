# Deployment Guide

This guide will help you deploy the Blog Platform to various hosting services.

## 🚀 Quick Deploy to Vercel (Recommended)

### Prerequisites

- GitHub account
- Vercel account
- PostgreSQL database (Neon, Supabase, or Railway)

### Steps

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables:
     ```
     DATABASE_URL=your-database-connection-string
     ```
   - Click "Deploy"

3. **Set up Database**
   - Run migrations on your production database
   - Seed with sample data (optional)

## 🗄 Database Setup Options

### Option 1: Neon (Recommended)

1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Use it as your `DATABASE_URL`

### Option 2: Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > Database
4. Copy the connection string
5. Use it as your `DATABASE_URL`

### Option 3: Railway

1. Go to [railway.app](https://railway.app)
2. Create a new PostgreSQL service
3. Copy the connection string
4. Use it as your `DATABASE_URL`

## 🔧 Environment Variables

Create a `.env.local` file with:

```env
DATABASE_URL="your-database-connection-string"
```

For production, add these to your hosting platform's environment variables section.

## 📊 Database Migration

After setting up your database, run:

```bash
# Push schema to database
npm run db:push

# Seed with sample data (optional)
npm run db:seed
```

## 🌐 Other Deployment Options

### Netlify

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables

### Railway

1. Connect your GitHub repository
2. Add PostgreSQL service
3. Set environment variables
4. Deploy automatically

### DigitalOcean App Platform

1. Connect your GitHub repository
2. Add PostgreSQL database
3. Set environment variables
4. Deploy

## 🔍 Post-Deployment Checklist

- [ ] Database is connected and migrations are run
- [ ] Environment variables are set correctly
- [ ] Application loads without errors
- [ ] Can create and view posts
- [ ] Categories work correctly
- [ ] Responsive design works on mobile
- [ ] All navigation links work

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**

   - Check your `DATABASE_URL` format
   - Ensure database is accessible from your hosting platform
   - Verify SSL settings if required

2. **Build Errors**

   - Check Node.js version (requires 18.17+)
   - Ensure all dependencies are installed
   - Check for TypeScript errors

3. **Runtime Errors**
   - Check browser console for client-side errors
   - Check server logs for API errors
   - Verify tRPC endpoints are working

### Getting Help

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with:
   - Error messages
   - Steps to reproduce
   - Environment details

## 📈 Performance Optimization

### Production Optimizations

- Enable Next.js Image Optimization
- Use CDN for static assets
- Implement caching strategies
- Monitor performance with Vercel Analytics

### Database Optimization

- Add indexes for frequently queried fields
- Use connection pooling
- Monitor query performance

## 🔒 Security Considerations

- Use HTTPS in production
- Validate all inputs with Zod schemas
- Implement rate limiting
- Use environment variables for sensitive data
- Regular security updates

## 📊 Monitoring

### Recommended Tools

- Vercel Analytics (if using Vercel)
- Sentry for error tracking
- Database monitoring tools
- Uptime monitoring

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"
      - run: npm install
      - run: npm run build
      - run: npm run db:push
```

## 📝 Maintenance

### Regular Tasks

- Update dependencies
- Monitor database performance
- Backup database regularly
- Review and update security measures
- Monitor application performance

### Updates

- Keep Next.js and dependencies updated
- Monitor for security vulnerabilities
- Test updates in staging environment first

---

**Happy Deploying! 🚀**
