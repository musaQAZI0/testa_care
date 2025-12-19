# Testa Care - Full Stack Web Application

A comprehensive web application for Testa Care, featuring a React frontend and Node.js/Express backend with MongoDB.

## 🌐 Live Deployment

- **Frontend**: https://testacare.co.uk
- **Backend API**: https://testa-care.co.uk

## 📁 Project Structure

```
├── src/                          # React frontend source
│   ├── components/               # Reusable React components
│   ├── pages/                    # Page components
│   └── App.js                    # Main app component
├── public/                       # Static assets
├── backend/                      # Node.js/Express backend
│   ├── config/                   # Database & configuration
│   ├── controllers/              # Route controllers
│   ├── middleware/               # Custom middleware
│   ├── models/                   # MongoDB schemas
│   ├── routes/                   # API routes
│   ├── utils/                    # Helper utilities
│   └── server.js                 # Server entry point
├── testa-care-backend-deploy/    # Production-ready backend package
└── deployment docs/              # Deployment guides
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- MongoDB Atlas account
- npm or yarn

### Frontend Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.development
   # Edit .env.development with your values
   ```

3. **Run development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view in browser.

4. **Build for production**
   ```bash
   npm run build
   ```

### Backend Setup

1. **Navigate to backend**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and other credentials
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Run production server**
   ```bash
   npm start
   ```

## 📋 Environment Variables

### Frontend (.env.development / .env.production)

```env
REACT_APP_API_BASE_URL=http://localhost:5000
```

### Backend (.env)

See `backend/.env.example` for all required variables:
- MongoDB connection string
- JWT secret
- Email SMTP configuration
- OAuth credentials (Google, LinkedIn)
- Frontend CORS origins

## 🔌 API Endpoints

Base URL: `https://testa-care.co.uk/api` or `http://localhost:5000/api`

### Public Endpoints
- `GET /api/health` - Health check
- `GET /api/jobs` - List all jobs
- `POST /api/contact` - Submit contact form
- `GET /api/team` - Get team members
- `GET /api/testimonials` - Get testimonials
- `GET /api/vacancies` - List vacancies

### Protected Endpoints (require authentication)
- `POST /api/upload` - Upload files
- `POST /api/jobs` - Create job posting (admin)
- `PUT /api/jobs/:id` - Update job (admin)
- `DELETE /api/jobs/:id` - Delete job (admin)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/linkedin` - LinkedIn OAuth

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- AOS (Animate On Scroll)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Passport.js (OAuth)
- JWT Authentication
- Nodemailer
- Multer (file uploads)

### Security Features
- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Input validation
- JWT token authentication
- Bcrypt password hashing

## 📦 Deployment

### Deploy Backend to Hostinger

Complete deployment package ready in `testa-care-backend-deploy/`

**Quick Deployment:**
1. Read: `testa-care-backend-deploy/QUICK_START.md`
2. Upload files to Hostinger
3. Install dependencies: `npm install --production`
4. Start application in Hostinger Node.js panel

**Detailed Guide:**
See `testa-care-backend-deploy/HOSTINGER_DEPLOYMENT_GUIDE.md`

### Deploy Frontend

1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Upload `build/` folder contents to your hosting (testacare.co.uk)

## 📚 Additional Documentation

- `BACKEND_DEPLOYMENT_STEPS.md` - Backend deployment overview
- `DEPLOYMENT_GUIDE.md` - General deployment guide
- `HOSTINGER_DEPLOYMENT.md` - Hostinger-specific deployment
- `EMAIL_SETUP_GUIDE.md` - Email configuration
- `backend/README.md` - Backend documentation

## 🧪 Testing

### API Testing
Postman collection available at `backend/POSTMAN_COLLECTION.json`

## 🔐 Security Notes

**IMPORTANT**:
- Never commit `.env` files to version control
- All sensitive credentials are in `.env` files (ignored by git)
- Use `.env.example` files as templates
- Rotate secrets regularly

## 📝 Features

- Company information pages
- Therapy services showcase
- Job listings and applications
- Contact form
- Admin portal
- Candidate portal
- OAuth authentication
- Legal pages (Privacy, Terms, Cookies)

## 📄 License

ISC

---

**Built for Testa Care**
