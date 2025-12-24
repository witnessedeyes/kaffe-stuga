# Kaffe Stuga Restaurant Website

A professional, full-stack website for Kaffe Stuga Restaurant built with Next.js, Prisma, and Tailwind CSS.

## 🚀 Setup & Installation

### 1. Requirements
- Node.js (v18+)
- PostgreSQL Database (e.g., Supabase)

### 2. Environment Variables
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your details:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `NEXTAUTH_SECRET`: A secure random string for authentication.

### 3. Install Dependencies
```bash
npm install
```

### 4. Database Initialization
Run these commands to set up the database schema and seed the initial menu data:
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 5. Running Localy
```bash
npm run dev
```

## 🛠 Features
- **Public Site**: Home, Dynamic Menu, About, Reviews, Contact.
- **Admin Dashboard**: Located at `/admin`. Manage menu items and view customer messages.
- **SEO**: Fully optimized with sitemaps and structured data.

## 📦 Handover Instructions
To give this website to someone else:
1. **Zip the folder**: Compress the entire `kaffe-stuga` directory (excluding `node_modules` and `.next`).
2. **Database**: They will need their own database (Supabase is recommended for easy setup).
3. **Deployment**: This project is optimized for **Vercel**. Connect the GitHub repository to Vercel and add the environment variables in the Vercel dashboard.

---
Built by Kaffe Stuga Digital Team.
