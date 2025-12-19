# Hostinger Deployment Guide for testa-care.co.uk Backend

## Prerequisites
- Hostinger hosting account with Node.js support
- Access to Hostinger control panel (hPanel)
- FTP/SSH access credentials
- Domain: testa-care.co.uk

---

## Step 1: Prepare Your Hostinger Account

### 1.1 Enable Node.js Application
1. Log into **Hostinger hPanel**
2. Go to **Advanced** → **Node.js**
3. Click **Create Application**
4. Configure:
   - **Application Root**: `/public_html` (or your preferred directory)
   - **Application URL**: `https://testa-care.co.uk`
   - **Node.js Version**: Select latest LTS (18.x or 20.x)
   - **Application Mode**: Production
   - **Application Startup File**: `server.js`

### 1.2 Note Your Application Details
- **Port Number**: Hostinger will assign a port (usually shown in Node.js panel)
- **Application Path**: Where your files will be uploaded

---

## Step 2: Upload Backend Files

### Option A: Using File Manager (Easiest)
1. In hPanel, go to **Files** → **File Manager**
2. Navigate to your Node.js application directory
3. **Delete** any existing files (if this is a fresh deployment)
4. Click **Upload** and upload all files from `testa-care-backend-deploy` folder:
   - All `.js` files
   - `package.json`
   - `.env` file
   - All folders: `config/`, `controllers/`, `middleware/`, `models/`, `routes/`, `scripts/`, `utils/`
   - `.htaccess` file
   - `uploads/` folder (create if not exists)

### Option B: Using FTP (FileZilla)
1. Connect to Hostinger via FTP:
   - **Host**: Your FTP hostname (from hPanel)
   - **Username**: Your FTP username
   - **Password**: Your FTP password
   - **Port**: 21
2. Navigate to your application directory
3. Upload all files from `testa-care-backend-deploy` folder

### Option C: Using SSH (Advanced)
```bash
# Connect via SSH
ssh your-username@your-server

# Navigate to application directory
cd public_html

# Upload files using rsync or scp
# (Upload from your local machine)
scp -r testa-care-backend-deploy/* username@hostname:/path/to/public_html/
```

---

## Step 3: Configure Environment Variables

### Option 1: Using hPanel (Recommended)
1. Go to **Advanced** → **Node.js**
2. Find your application and click **Edit**
3. Scroll to **Environment Variables**
4. Add each variable from the `.env` file:

```
MONGODB_URI = mongodb+srv://musaqazi54:Pakistan1947@cluster0.im1x1fy.mongodb.net/testa-care?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET = f00e9201d46214d717c2deaa8da9dd3ac659bf736b82c565f143e032081f17d7
EMAIL_HOST = smtp.hostinger.com
EMAIL_PORT = 465
EMAIL_SECURE = true
EMAIL_USER = info@testacare.co.uk
EMAIL_PASSWORD = Manchester311262x
EMAIL_FROM = info@testacare.co.uk
EMAIL_TO = info@testacare.co.uk
FRONTEND_URL = https://testacare.co.uk,https://www.testacare.co.uk
FRONTEND_URLS = https://testacare.co.uk,https://www.testacare.co.uk
SESSION_SECRET = 78ed444e549356bce0a95e0c55a8028aadd46cb2e30dfc0208eb073cd24a5cbf
NODE_ENV = production
PORT = 5000
```

5. Click **Save**

### Option 2: Keep .env File
If you uploaded the `.env` file, it should work automatically. Make sure it's in the root directory.

---

## Step 4: Install Dependencies

### Via hPanel SSH Terminal
1. In hPanel, go to **Advanced** → **SSH Access**
2. Open **Web Terminal** or use SSH client
3. Navigate to your application directory:
```bash
cd public_html  # or your app directory
```

4. Install dependencies:
```bash
npm install --production
```

This will install all packages listed in `package.json`.

---

## Step 5: Start the Application

### Method 1: Via Node.js Panel (Recommended)
1. Go to **Advanced** → **Node.js**
2. Find your application
3. Click the **Start** button or **Restart** if already running
4. Application status should show as **Running**

### Method 2: Via SSH
```bash
# Using npm
npm start

# Or using PM2 (if available)
pm2 start server.js --name testa-care-backend
pm2 save
```

---

## Step 6: Verify Deployment

### Test the API Endpoints:
1. **Health Check**:
   - Visit: `https://testa-care.co.uk/api/health`
   - Expected: `{"status":"OK","message":"Server is running"}`

2. **Jobs Endpoint**:
   - Visit: `https://testa-care.co.uk/api/jobs`
   - Expected: `{"success":true,"count":0,"data":[]}`

3. **Test from Frontend**:
   - Make sure your frontend `.env.production` has: `REACT_APP_API_BASE_URL=https://testa-care.co.uk`
   - Rebuild frontend: `npm run build`
   - Deploy frontend to testacare.co.uk

---

## Step 7: Monitor and Troubleshoot

### Check Application Logs
1. In hPanel → **Node.js** → Click on your app
2. View **Application Logs**
3. Look for errors or connection issues

### Common Issues:

#### 1. **503 Service Unavailable**
- **Cause**: Application not started
- **Fix**: Start the application in Node.js panel

#### 2. **MongoDB Connection Error**
- **Cause**: Wrong MongoDB URI or network issue
- **Fix**: Verify `MONGODB_URI` in environment variables
- **Fix**: Whitelist Hostinger IP in MongoDB Atlas

#### 3. **Port Already in Use**
- **Cause**: Port conflict
- **Fix**: Change `PORT` in environment variables to Hostinger assigned port

#### 4. **CORS Errors**
- **Cause**: Frontend URL not in allowed origins
- **Fix**: Verify `FRONTEND_URLS` includes both `https://testacare.co.uk` and `https://www.testacare.co.uk`

#### 5. **Module Not Found**
- **Cause**: Dependencies not installed
- **Fix**: Run `npm install` again in SSH

---

## Step 8: Set Up Auto-Restart (Optional but Recommended)

### Using PM2 (If Available)
```bash
# Install PM2 globally
npm install -g pm2

# Start app with PM2
pm2 start server.js --name testa-care-backend

# Save PM2 configuration
pm2 save

# Set PM2 to start on system boot
pm2 startup
```

---

## File Structure on Server

After deployment, your directory should look like:

```
/public_html/ (or your app directory)
├── config/
├── constants/
├── controllers/
├── middleware/
├── models/
├── routes/
├── scripts/
├── utils/
├── uploads/
├── .env
├── .htaccess
├── .gitignore
├── server.js
├── package.json
├── package-lock.json
└── node_modules/ (created after npm install)
```

---

## MongoDB Atlas IP Whitelist

**IMPORTANT**: Add Hostinger server IP to MongoDB Atlas

1. Get your Hostinger server IP:
```bash
curl ifconfig.me
```

2. Go to MongoDB Atlas → **Network Access**
3. Click **Add IP Address**
4. Add the Hostinger server IP
5. Or add `0.0.0.0/0` to allow all (less secure but works)

---

## Environment Update Checklist

✅ `.env` file uploaded with correct values
✅ Environment variables set in hPanel (if not using .env file)
✅ MongoDB URI is correct
✅ Email credentials are correct
✅ Frontend URLs include both testacare.co.uk and www.testacare.co.uk
✅ NODE_ENV set to `production`
✅ Port matches Hostinger assigned port (if different from 5000)

---

## Post-Deployment

### Update Frontend
1. Update frontend `.env.production`:
   ```
   REACT_APP_API_BASE_URL=https://testa-care.co.uk
   ```
2. Rebuild: `npm run build`
3. Deploy to testacare.co.uk

### Test Complete Flow
1. Visit frontend: `https://testacare.co.uk`
2. Test contact form
3. Test job applications
4. Verify email sending works

---

## Maintenance

### Updating the Backend
1. Make changes locally
2. Test locally: `npm run dev`
3. Upload changed files via FTP/File Manager
4. Restart application in hPanel Node.js panel

### Viewing Logs
- hPanel → Node.js → Your App → Application Logs
- Or via SSH: `pm2 logs testa-care-backend`

### Restarting Application
- hPanel → Node.js → Click Restart button
- Or via SSH: `pm2 restart testa-care-backend`

---

## Support Resources

- **Hostinger Support**: https://www.hostinger.com/tutorials/how-to-deploy-nodejs
- **MongoDB Atlas**: https://www.mongodb.com/docs/atlas/
- **Node.js Docs**: https://nodejs.org/docs/

---

## Quick Reference Commands

```bash
# Install dependencies
npm install --production

# Start application
npm start

# Check application status (PM2)
pm2 status

# View logs (PM2)
pm2 logs

# Restart application (PM2)
pm2 restart testa-care-backend

# Stop application (PM2)
pm2 stop testa-care-backend
```

---

**Deployment Date**: $(date)
**Backend Version**: 1.0.0
**Node.js Version**: Check in hPanel
**Domain**: https://testa-care.co.uk
**Frontend Domain**: https://testacare.co.uk
