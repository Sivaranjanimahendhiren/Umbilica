# ✅ Deploy UMBILICA Landing to Vercel - Single Project

## Fixed Configuration

The repository has been updated to deploy **ONLY the landing folder** as a single project.

---

## 🚀 Deploy Now

### One-Click Deployment:

**Click this link:**
```
https://vercel.com/new?repository-url=https://github.com/Sivaranjanimahendhiren/Umbilica
```

---

## ✨ What Changed

**Before:** Vercel detected multiple projects (landing + ml_models)

**Now:** Vercel will only deploy the landing folder as a single UMBILICA project

### Configuration:
- ✅ `vercel.json` - Set to deploy only `/landing` folder
- ✅ `.vercelignore` - Excludes `ml_models/` and all Python files
- ✅ `outputDirectory` - Points to `landing/`
- ✅ `framework` - Set to static (no build needed)

---

## 📋 Deployment Steps

1. Click the one-click deployment link above

2. Vercel will show:
   - Project: UMBILICA
   - Framework: Static (HTML/CSS/JS)
   - Root Directory: (leave as is)
   - Output Directory: landing/ (auto-detected)

3. Click "Deploy"

4. Wait 1-2 minutes

5. Get your live URL: `https://umbilica-xxxxx.vercel.app`

---

## 🔐 After Deployment - Login

**Demo Account:**
- Email: `sarah@demo.com`
- Password: `password123`

**Steps:**
1. Visit your Vercel URL
2. Click "LOGIN" button
3. Click "Login as Sarah Demo"
4. Full dashboard loads!

---

## 📂 What Gets Deployed

Only the `landing/` folder:
- ✅ index.html
- ✅ setup.html
- ✅ complete-app.html
- ✅ assets/ (CSS, JS, images)
- ✅ All 207 files in landing/

**NOT deployed:**
- ❌ ml_models/ (backend - optional)
- ❌ Python files
- ❌ Documentation files
- ❌ Root config files

---

## ✅ Single Project

This deployment is a **single UMBILICA project** - not multiple apps!

---

## 🎯 Deploy Now

**One-Click Link:**
```
https://vercel.com/new?repository-url=https://github.com/Sivaranjanimahendhiren/Umbilica
```

Your live UMBILICA app will be ready in 1-2 minutes! 🚀
