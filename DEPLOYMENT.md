# 🚀 Deploy to Vercel (2 minutes)

## Step 1: Push to GitHub

1. **Create a new repository** on GitHub
2. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/upupdndnapp.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy on Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign up/login
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure the project**:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

## Step 3: Add Environment Variables

In the Vercel dashboard, add these environment variables:

### Required:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Random string for JWT signing
- `NEXTAUTH_URL` - Your Vercel domain (e.g., `https://your-app.vercel.app`)

### Optional:
- `OPENAI_API_KEY` - For AI agent functionality
- `GOOGLE_CLIENT_ID` - For Google OAuth
- `GOOGLE_CLIENT_SECRET` - For Google OAuth

## Step 4: Set up Database

### Option A: Vercel Postgres (Easiest)
1. In Vercel dashboard, go to "Storage"
2. Click "Create Database"
3. Choose "Postgres"
4. Copy the connection string to `DATABASE_URL`

### Option B: External Database
- **Neon** (free tier): https://neon.tech
- **Supabase** (free tier): https://supabase.com
- **Railway** (if you prefer): https://railway.app

## Step 5: Deploy

1. **Click "Deploy"**
2. **Wait for build** (2-3 minutes)
3. **Your app is live!** 🎉

## Step 6: Set up Database Schema

After deployment, run this command in Vercel's terminal or use Prisma Studio:

```bash
npx prisma db push
```

## Troubleshooting

### Build Errors
- Make sure all dependencies are in `package.json`
- Check that `next.config.js` is valid

### Database Connection
- Verify `DATABASE_URL` is correct
- Ensure database is accessible from Vercel

### Authentication Issues
- Check `NEXTAUTH_SECRET` is set
- Verify `NEXTAUTH_URL` matches your domain

## Next Steps

1. **Test the app** at your Vercel URL
2. **Create your first account** at `/auth/signup`
3. **Start using your AI team!**

---

**That's it!** Your AI team platform is now live and ready for users. 🚀 