# 🏥 Complete Login & Dashboard Flow Test

## ✅ System Status

### Servers Running:
- ✅ **Landing Server**: http://127.0.0.1:3003/
- ✅ **Main Dashboard**: http://localhost:3000/
- ✅ **Database**: users.json (with registered user)

---

## 📋 Test Credentials (From Database)

```
Email: mksivaranjani2005@gmail.com
Phone: 8870519978
Password: Abcd@123
```

### User Data Stored:
- **Name**: Sivaranjani Mahendhiren
- **Age**: 21
- **Blood Group**: O+
- **Height**: 164 (cm)
- **Weight**: 64 (kg)
- **Weeks of Pregnancy**: 19
- **Hospital**: Sri Mithra Hospitals, pondicherry
- **Location**: Lat: 11.912613732921246, Long: 79.63525899212618

---

## 🚀 Complete Login Flow

### Step 1: Open Login Page
```
URL: http://127.0.0.1:3003/login.html
```

### Step 2: Enter Credentials
- **Email or Phone**: `mksivaranjani2005@gmail.com` (or `8870519978`)
- **Password**: `Abcd@123`

### Step 3: Click "Sign In"
- Shows success message: "Login successful! Redirecting to dashboard..."
- Waits 3 seconds
- **SHOULD REDIRECT TO**: http://localhost:3000/

### Step 4: Dashboard Loads
Expected to see on dashboard:
- **Header**: "Welcome, Sivaranjani! 👋"
- **Personal Information**:
  - Full Name: Sivaranjani Mahendhiren
  - Age: 21
  - Blood Group: O+
  - Email: mksivaranjani2005@gmail.com
  - Phone: 8870519978

- **Physical Measurements**:
  - Height: 164
  - Weight: 64
  - Hospital: Sri Mithra Hospitals , pondicherry
  - Location: Lat: 11.912613732921246, Long: 79.63525899212618

- **Pregnancy Information**:
  - Weeks of Pregnancy: 19 weeks
  - Expected Due Date: (auto-calculated)
  - Trimester: 2nd Trimester
  - Status: Active

- **Charts**:
  - Pregnancy Progress Gauge (showing 19/40 weeks)
  - Health Metrics Bar Chart

- **Wellness Tips & Neonatal Care Guidelines**

### Step 5: Logout
- Click "Logout" button in top-right
- **Should redirect to**: http://127.0.0.1:3003/login.html

---

## 🔧 Troubleshooting

### If Dashboard Not Loading:

#### 1. Check Browser Console (F12):
- Look for console errors
- Check Network tab for failed requests
- Look for CORS errors

#### 2. Verify API is Working:
Run in PowerShell:
```powershell
$userId = '1797315527470'
(Invoke-WebRequest -Uri "http://127.0.0.1:3003/api/profile/$userId" -UseBasicParsing).Content
```
Should return user JSON data

#### 3. Check localStorage:
In browser console (F12 → Console):
```javascript
console.log(localStorage.getItem('userId'))
console.log(localStorage.getItem('userEmail'))
```
Should show: `1797315527470` and `mksivaranjani2005@gmail.com`

#### 4. Clear Browser Cache:
- Press `Ctrl+Shift+Delete`
- Clear all data
- Try again

#### 5. Restart Servers:
```bash
# Stop both servers (Ctrl+C)
# Kill any node processes if needed:
# In PowerShell: Get-Process node | Stop-Process -Force

# Restart Landing:
cd d:\umbilica\landing
node server.mjs

# In another terminal, restart Main:
cd d:\umbilica\main
npm run dev
```

### If Login Fails:

1. **Verify credentials** are exactly:
   - Email: `mksivaranjani2005@gmail.com`
   - Password: `Abcd@123`

2. **Check users.json exists**:
   ```
   d:\umbilica\landing\users.json
   ```

3. **Check API login endpoint** works:
   ```bash
   curl -X POST http://127.0.0.1:3003/api/login \
     -H "Content-Type: application/json" \
     -d '{"emailOrPhone":"mksivaranjani2005@gmail.com","password":"Abcd@123"}'
   ```
   Should return: `{"success":true,"userId":"1797315527470","email":"mksivaranjani2005@gmail.com"}`

---

## 📊 Expected Dashboard Layout

```
┌─────────────────────────────────────────────────┐
│  🏥 Maternal & Neonatal Care Dashboard  [Logout] │
├─────────────────────────────────────────────────┤
│  Welcome, Sivaranjani! 👋                        │
│  Maternal & Neonatal Care Management            │
├─────────────────────────────────────────────────┤
│ ┌─────────────────┬──────────────────┬──────────┐
│ │ Personal Info   │ Physical Measure │ Pregnancy│
│ ├─────────────────┼──────────────────┼──────────┤
│ │ Name: Sivaran.. │ Height: 164      │ Weeks: 19│
│ │ Age: 21         │ Weight: 64       │ Due: ... │
│ │ Blood: O+       │ Location: ...    │ Trimest: │
│ │ Email: mksi...  │ Hospital: Sri..  │ Status:  │
│ │ Phone: 8870...  │                  │ Active   │
│ └─────────────────┴──────────────────┴──────────┘
│ ┌────────────────────────────────────────────────┐
│ │ Health Monitoring                              │
│ │ ├─ Pregnancy Week: 19/40 weeks                │
│ │ ├─ Neonatal Care: Ready                       │
│ │ └─ Overall Health: Good                       │
│ └────────────────────────────────────────────────┘
│ ┌────────────────────────────────────────────────┐
│ │ ✓ Wellness Tips                               │
│ │ ✓ Hydration guidelines                        │
│ │ ✓ Nutrition recommendations                   │
│ └────────────────────────────────────────────────┘
│ ┌────────────────┬──────────────────────────────┐
│ │ Pregnancy Chart│ Health Metrics Chart         │
│ │ (Gauge 19/40)  │ (Bar chart)                  │
│ └────────────────┴──────────────────────────────┘
└─────────────────────────────────────────────────┘
```

---

## ✨ What Should Happen

1. ✅ Login accepts credentials
2. ✅ Shows "Login successful" message
3. ✅ localStorage stores userId & email
4. ✅ Waits 3 seconds
5. ✅ Redirects to http://localhost:3000/
6. ✅ Dashboard checks if userId exists in localStorage
7. ✅ Calls API to fetch user profile
8. ✅ All user data displays in dashboard
9. ✅ Charts render with pregnancy data
10. ✅ Logout button works and redirects to login

---

## 🎯 Key URLs

| Purpose | URL |
|---------|-----|
| Landing Home | http://127.0.0.1:3003/ |
| Sign Up | http://127.0.0.1:3003/signup.html |
| **LOGIN** | **http://127.0.0.1:3003/login.html** ← START HERE |
| **DASHBOARD** | **http://localhost:3000/** ← AFTER LOGIN |

---

## 📝 Notes

- Dashboard will NOT load if not logged in (redirects to login)
- Password is NOT displayed in dashboard (only stored for auth)
- All other registration data IS displayed
- Charts use ECharts library (CDN)
- Due date is auto-calculated from weeks
- Trimester auto-calculated from weeks

---

## 🎉 Success Indicators

✅ You're successful if you see:
- Login page accepts credentials
- Success message appears
- Redirects to dashboard
- Dashboard shows "Welcome, Sivaranjani! 👋"
- All personal data displays
- Charts render
- Pregnancy progress shows "19/40 weeks"

