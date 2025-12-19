# Testa Care Backend - Deployment Package

## 📦 Package Contents

This is a **ready-to-deploy** backend package for **testa-care.co.uk** on Hostinger.

### What's Included:
- ✅ All backend application files
- ✅ Pre-configured `.env` for production
- ✅ `.htaccess` for Hostinger Node.js setup
- ✅ Complete deployment documentation
- ✅ Database connection configured (MongoDB Atlas)
- ✅ Email service configured (Hostinger SMTP)
- ✅ CORS configured for testacare.co.uk frontend

---

## 🎯 Deployment Target

- **Domain**: https://testa-care.co.uk
- **Frontend**: https://testacare.co.uk (separate domain)
- **Database**: MongoDB Atlas (already configured)
- **Email**: info@testacare.co.uk via Hostinger SMTP

---

## 🚀 How to Deploy

### Quick Method (5 minutes):
Read: **QUICK_START.md**

### Complete Method (with details):
Read: **HOSTINGER_DEPLOYMENT_GUIDE.md**

---

## 📋 Pre-Deployment Checklist

Before uploading to Hostinger:

- [ ] **Hostinger Account**: Has Node.js support
- [ ] **Domain Setup**: testa-care.co.uk points to Hostinger
- [ ] **MongoDB Atlas**:
  - [ ] Whitelist Hostinger IP or 0.0.0.0/0
  - [ ] Database user credentials are correct
- [ ] **Email Credentials**: Verified in .env file
- [ ] **Files Ready**: All files from this folder ready to upload

---

## 🔑 Important Files

| File | Purpose |
|------|---------|
| `.env` | **CRITICAL** - Contains all secrets & config |
| `server.js` | Application entry point |
| `package.json` | Dependencies list |
| `.htaccess` | Apache/Node.js proxy configuration |
| `config/db.js` | MongoDB connection |
| `routes/*` | API endpoints |

---

## 🌐 API Endpoints (After Deployment)

Your backend will respond at:

- `https://testa-care.co.uk/api/health` - Health check
- `https://testa-care.co.uk/api/jobs` - Job listings
- `https://testa-care.co.uk/api/contact` - Contact form
- `https://testa-care.co.uk/api/team` - Team members
- `https://testa-care.co.uk/api/testimonials` - Testimonials
- `https://testa-care.co.uk/api/vacancies` - Vacancies
- `https://testa-care.co.uk/api/auth` - Authentication
- `https://testa-care.co.uk/api/upload` - File uploads

---

## ⚙️ Environment Configuration

The `.env` file is pre-configured with:

- ✅ MongoDB Atlas connection
- ✅ JWT secret for authentication
- ✅ Email SMTP settings (Hostinger)
- ✅ Frontend CORS allowlist
- ✅ Session secrets
- ✅ Production mode settings

**Security Note**: Keep `.env` file secure. It contains sensitive credentials.

---

## 🔧 After Deployment

### 1. Test Backend
```bash
curl https://testa-care.co.uk/api/health
# Expected: {"status":"OK","message":"Server is running"}
```

### 2. Update Frontend
Edit your frontend `.env.production`:
```
REACT_APP_API_BASE_URL=https://testa-care.co.uk
```

### 3. Rebuild Frontend
```bash
npm run build
```

### 4. Deploy Frontend
Upload the `build` folder to testacare.co.uk

---

## 📊 Package Statistics

- **JavaScript Files**: 38+
- **Folders**: 10
- **Dependencies**: 14 npm packages
- **Routes**: 8 API route groups
- **Models**: 6 MongoDB models

---

## 🛠️ Maintenance

### View Logs
- Hostinger hPanel → Node.js → Application Logs

### Restart Application
- Hostinger hPanel → Node.js → Restart button

### Update Application
1. Upload changed files via File Manager/FTP
2. SSH: `npm install` (if package.json changed)
3. Restart application

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| 503 Error | Start Node.js app in hPanel |
| MongoDB Error | Whitelist Hostinger IP in Atlas |
| CORS Error | Check FRONTEND_URLS in .env |
| Module Error | Run `npm install` via SSH |

---

## 📞 Support

- Full Guide: `HOSTINGER_DEPLOYMENT_GUIDE.md`
- Quick Start: `QUICK_START.md`
- Hostinger Docs: https://www.hostinger.com/tutorials/how-to-deploy-nodejs

---

**Package Version**: 1.0.0
**Created**: December 2024
**Platform**: Hostinger Node.js Hosting
**Node.js**: 18.x or 20.x LTS

---

## ⚡ Ready to Deploy?

1. **Upload all files** to Hostinger File Manager
2. **Run** `npm install --production` via SSH
3. **Start** the application in Node.js panel
4. **Test** https://testa-care.co.uk/api/health

**Good luck with your deployment!** 🚀
