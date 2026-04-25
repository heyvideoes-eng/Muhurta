# 🔱 Muhurat Commercial Deployment Guide

This document outlines the steps to take the **Muhurat Heritage Platform** live for a commercial sale.

## 1. Hosting Infrastructure
- **Frontend**: Deploy the HTML/CSS/JS files to **Vercel**, **Netlify**, or **Cloudflare Pages**.
- **Backend**: Deploy the NestJS engine to **Railway.app**, **Render.com**, or **AWS Elastic Beanstalk**.
- **Database**: Provision a **PostgreSQL** instance (Railway or Supabase).

## 2. Environment Configuration (.env)
Create a `.env` file in the backend production environment with:
```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=postgres://user:password@host:5432/muhurat
JWT_SECRET=YOUR_SECURE_SECRET
RAZORPAY_KEY=...
ANTHROPIC_API_KEY=...
```

## 3. Database Migration
The backend is configured to automatically switch to PostgreSQL when `DATABASE_URL` is present.
- Change `TypeOrmModule` config in `app.module.ts` to use `postgres` driver.
- Run `npm run build` then `npm run start:prod`.

## 4. API Keys
Ensure your buyer has their own keys for:
- **Razorpay**: For taking real payments.
- **Anthropic**: For the AI Jewellery Prompt Generator.
- **SendGrid**: For email order confirmations.

---
✅ **The platform is currently in "Safe Simulation Mode" for local testing but is 100% ready for these keys.**
