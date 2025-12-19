# Quick Start - Deploy to Hostinger

## 🚀 Quick Deployment Steps

### 1. **Log into Hostinger hPanel**
   - Go to: https://hpanel.hostinger.com/

### 2. **Set Up Node.js Application**
   - Navigate to: **Advanced** → **Node.js**
   - Click **"Create Application"**
   - Settings:
     - **Application Root**: `/public_html` or `/domains/testa-care.co.uk/public_html`
     - **Application URL**: `https://testa-care.co.uk`
     - **Node.js Version**: Latest LTS (18.x or 20.x)
     - **Application Startup File**: `server.js`
     - **Application Mode**: Production
   - Click **Create**

### 3. **Upload Files**
   - Go to: **Files** → **File Manager**
   - Navigate to your Node.js application directory
   - Upload ALL files from this `testa-care-backend-deploy` folder

### 4. **Install Dependencies**
   - Go to: **Advanced** → **SSH Access**
   - Open **Web Terminal**
   - Run:
     ```bash
     cd /path/to/your/app
     npm install --production
     ```

### 5. **Start Application**
   - Go back to: **Advanced** → **Node.js**
   - Find your application
   - Click **"Start"** or **"Restart"**

### 6. **Test It!**
   - Visit: `https://testa-care.co.uk/api/health`
   - Expected: `{"status":"OK","message":"Server is running"}`

---

## ✅ Checklist Before Deployment

- [ ] Hostinger account has Node.js support enabled
- [ ] Domain testa-care.co.uk is pointing to Hostinger
- [ ] MongoDB Atlas IP whitelist includes Hostinger server IP (or 0.0.0.0/0)
- [ ] All files from `testa-care-backend-deploy` are ready to upload
- [ ] `.env` file is included with correct values

---

## 🔧 If Something Goes Wrong

### Backend Returns 503 Error
- Check if Node.js app is **started** in hPanel
- Check **Application Logs** in Node.js panel
- Make sure `npm install` completed successfully

### MongoDB Connection Error
- Add Hostinger IP to MongoDB Atlas whitelist
- Verify `MONGODB_URI` in `.env` is correct

### Can't Access /api/health
- Check Node.js application is running
- Verify domain DNS is pointing to Hostinger
- Check `.htaccess` file is uploaded

---

## 📁 What's in This Package?

```
testa-care-backend-deploy/
├── config/           - Database & passport configuration
├── controllers/      - API logic for routes
├── middleware/       - Authentication, error handling
├── models/          - MongoDB schemas
├── routes/          - API endpoints
├── scripts/         - Database seeding scripts
├── utils/           - Helper functions
├── uploads/         - File upload directory
├── .env             - Environment variables (IMPORTANT!)
├── .htaccess        - Apache/Node.js configuration
├── server.js        - Main application entry point
├── package.json     - Dependencies list
└── HOSTINGER_DEPLOYMENT_GUIDE.md - Full deployment guide
```

---

## 🌐 After Backend is Deployed

Update your frontend:
1. Edit `.env.production`:
   ```
   REACT_APP_API_BASE_URL=https://testa-care.co.uk
   ```
2. Rebuild: `npm run build`
3. Deploy to testacare.co.uk

---

## 📞 Need Help?

Read the full guide: **HOSTINGER_DEPLOYMENT_GUIDE.md**

Common endpoints to test:
- Health: `https://testa-care.co.uk/api/health`
- Jobs: `https://testa-care.co.uk/api/jobs`
- Team: `https://testa-care.co.uk/api/team`
- Contact: `https://testa-care.co.uk/api/contact` (POST)

---

**Ready to deploy? Upload all files and follow the steps above!** 🚀
