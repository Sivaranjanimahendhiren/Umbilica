# UMBILICA - Vercel Deployment Guide

## ✅ Automatic Deployment Instructions

Your UMBILICA application has been configured for Vercel deployment. Follow these steps:

### Step 1: Go to Vercel
Visit: https://vercel.com

### Step 2: Connect GitHub Repository
1. Click "New Project"
2. Click "Import Git Repository"
3. Enter: `https://github.com/Sivaranjanimahendhiren/Umbilica`
4. Click "Import"

### Step 3: Configure Project
1. **Project Name:** Umbilica (or your preferred name)
2. **Framework Preset:** Other (since it's static HTML)
3. **Root Directory:** Keep empty or set to `.`
4. Leave other settings as default
5. Click "Deploy"

### Step 4: Wait for Deployment
- Vercel will build and deploy your project
- You'll see deployment progress in real-time
- Once complete, you'll get a unique URL

### Step 5: Access Your App
After deployment completes, you'll get a URL like:
```
https://umbilica-xxxxx.vercel.app
```

Visit this URL to access the complete UMBILICA platform!

---

## 📋 What Gets Deployed

The `landing` folder contains:
- ✅ index.html (Landing page with login modal)
- ✅ setup.html (Database initialization)
- ✅ complete-app.html (Full dashboard)
- ✅ All CSS, JavaScript, and assets
- ✅ All vendor libraries (Bootstrap, FontAwesome, etc.)
- ✅ Demo account pre-configured

---

## 🔐 Demo Login Credentials

After deployment, login with:
- **Email:** sarah@demo.com
- **Password:** password123

---

## 🎯 Features Available

✅ Complete landing page with pink+white theme
✅ One-click demo login button
✅ Full UMBILICA dashboard
✅ SOS emergency system with real-time map
✅ Appointment scheduling
✅ Support groups integration
✅ Medical records
✅ 14 AI models for health predictions
✅ localStorage database (data persists in browser)
✅ Responsive design (mobile + desktop)
✅ Smooth animations

---

## 🚀 Deployment URL

Once deployed, your app will be live at a URL like:
```
https://umbilica-xxxxx.vercel.app/landing/index.html
```

Or with the root rewrite:
```
https://umbilica-xxxxx.vercel.app
```

---

## 📝 Important Notes

1. **Data Storage:** Uses browser localStorage - data is local to each browser
2. **No Backend Required:** This is a frontend-only application
3. **Static Hosting:** All files are static (HTML, CSS, JS)
4. **Free Deployment:** Vercel's free tier is sufficient
5. **Auto-Updates:** Every push to main branch auto-deploys

---

## 🔄 To Deploy Updates

1. Make changes in your local repository
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
3. Vercel automatically redeploys

---

## 📞 Troubleshooting

**App not loading?**
- Check that landing folder is included in GitHub repo
- Verify vercel.json is properly configured
- Check Vercel deployment logs

**Login not working?**
- Open browser Developer Tools (F12)
- Check Console for errors
- Clear browser cache and reload
- Use the setup.html page first

**Styling looks broken?**
- Vercel might need configuration update
- Try clearing Vercel cache and redeploying
- Verify CSS paths are relative

---

## 📂 Repository Structure

```
Umbilica/
├── landing/              ← Deployed to Vercel
│   ├── index.html       ← Main entry point
│   ├── setup.html       ← Setup page
│   ├── complete-app.html ← Dashboard
│   ├── assets/          ← CSS, JS, images
│   └── ...
├── vercel.json          ← Vercel configuration
└── ml_models/           ← Backend (optional)
```

---

## ✨ Next Steps

1. ✅ GitHub push complete
2. ⏳ Deploy to Vercel (follow steps above)
3. 📱 Get your live URL
4. 🎉 Share with others!

---

For questions or issues, check the GitHub repository:
https://github.com/Sivaranjanimahendhiren/Umbilica
