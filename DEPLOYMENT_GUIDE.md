# Production Deployment Guide: Kaffe Stuga

To sell this website as a professional product, you should deploy it using **Vercel** (Frontend) and **Supabase** (Database).

## Step 1: Database Setup (Supabase)
1. Go to [Supabase.com](https://supabase.com) and create a free account.
2. Create a "New Project" named `kaffe-stuga`.
3. Go to **Project Settings** -> **Database**.
4. Copy the **Connection String** (Transaction mode). It will look like this:
   `postgres://postgres.[ID]:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres`
5. **CRITICAL**: Make sure to replace `[PASSWORD]` with the password you set when creating the project.

## Step 2: Push the Schema
Open your terminal in the project folder and run:
```bash
# 1. Update your .env with the Supabase URL
# 2. Sync the database
npx prisma db push
# 3. Add the initial menu data
npx prisma db seed
```

## Step 3: Frontend Deployment (Vercel)
1. Push your code to a **Private GitHub Repository**.
2. Go to [Vercel.com](https://vercel.com) and click **"Add New" -> "Project"**.
3. Import your GitHub repository.
4. **Environment Variables**: Add the following in the Vercel dashboard:
   - `DATABASE_URL`: (The Supabase connection string from Step 1)
   - `NEXTAUTH_SECRET`: (Generate one using `openssl rand -base64 32`)
   - `NEXTAUTH_URL`: (Your future live URL, e.g., `https://kaffe-stuga.vercel.app`)
5. Click **Deploy**.

## Step 4: Final Handover
1. Go to **Settings -> Domains** in Vercel to add a custom domain (purchased from Namecheap/GoDaddy).
2. Once the site is live, give the client the URL and the **Admin Credentials** (from your seed file).

---
### Pro Tip for Selling
*Present the "Admin Panel" as a standalone software product. Explain that they can manage their business from their phone, which justifies a higher selling price.*
