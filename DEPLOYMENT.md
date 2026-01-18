# 🚀 Deployment Guide

This guide will help you deploy the PickleBook application to production.

## 📋 Pre-Deployment Checklist

- ✅ Firebase project configured with Google Authentication
- ✅ Production build tested locally
- ✅ Environment variables configured
- ✅ Repository pushed to GitHub

## 🌐 Frontend Deployment (Vercel)

### Option 1: Deploy via GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Configure settings:
     - Framework: React (Vite)
     - Build Command: `cd frontend && npm run build`
     - Output Directory: `frontend/dist`
     - Root Directory: Leave blank

3. **Environment Variables** (if needed)
   - In Vercel dashboard → Settings → Environment Variables
   - Add any production environment variables

4. **Deploy**
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

### Option 2: Deploy via CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

## 🖥️ Backend Deployment (Railway)

### Option 1: Railway (Recommended)

1. **Go to Railway**
   - Visit [railway.app](https://railway.app)
   - Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select "backend" folder as root

3. **Configure Deployment**
   - Start Command: `node index.js`
   - Port: Railway will automatically set PORT environment variable

4. **Environment Variables**
   - Add any necessary environment variables in Railway dashboard

### Option 2: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name-backend
   ```

3. **Deploy**
   ```bash
   git subtree push --prefix backend heroku main
   ```

## 🔗 Full-Stack Integration

### Update Frontend API URLs

1. **Environment-based API URLs**
   - Create `frontend/src/config.ts`:
   ```typescript
   export const API_BASE_URL = 
     process.env.NODE_ENV === 'production' 
       ? 'https://your-backend-url.railway.app'
       : 'http://localhost:3001'
   ```

2. **Update API calls** to use the config

### CORS Configuration

Make sure your backend allows requests from your frontend domain:

```javascript
// backend/index.js
app.use(cors({
  origin: [
    'http://localhost:5173', 
    'http://localhost:5174',
    'https://your-frontend.vercel.app'
  ]
}));
```

## 📱 Custom Domain (Optional)

### Vercel Custom Domain
1. Go to Vercel Dashboard → Domains
2. Add your custom domain
3. Update DNS settings as instructed

### Railway Custom Domain
1. Go to Railway Dashboard → Settings
2. Add custom domain
3. Configure DNS

## 🔐 Production Security

### Firebase Security
- Update Firebase authorized domains
- Add your production URLs to Firebase Console

### Environment Variables
- Never commit sensitive data
- Use environment variables for all secrets
- Rotate API keys regularly

## 📊 Monitoring & Analytics

### Add Analytics (Optional)
```bash
cd frontend
npm install @vercel/analytics
```

Add to your app:
```typescript
import { Analytics } from '@vercel/analytics/react'

function App() {
  return (
    <>
      {/* Your app */}
      <Analytics />
    </>
  )
}
```

## 🚀 Deployment Commands Summary

```bash
# Build and test locally
cd frontend && npm run build
cd ../backend && npm start

# Deploy to Git
git add .
git commit -m "Deploy to production"
git push origin main

# Deploy via Vercel CLI (optional)
vercel --prod
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Fails**
   - Check all dependencies are installed
   - Verify Node.js version compatibility
   - Check for TypeScript errors

2. **Firebase Auth Not Working**
   - Verify authorized domains in Firebase Console
   - Check Firebase configuration

3. **API Calls Failing**
   - Verify backend URL is correct
   - Check CORS configuration
   - Verify backend is running

### Getting Help

- Check Vercel/Railway logs
- Test locally first
- Verify environment variables
- Check browser console for errors

## 🎉 Post-Deployment

1. **Test All Features**
   - Authentication flow
   - Booking process
   - Mobile responsiveness

2. **Update Documentation**
   - Add live URLs to README
   - Document any production-specific setup

3. **Share Your App**
   - Your app is now live and ready to share!

---

🎉 Congratulations! Your PickleBook application is now deployed and ready for users!