# Full-Stack Authentication Application

A production-ready full-stack web application featuring JWT-based authentication with a modern React frontend and Node.js/Express backend.

## 🚀 Project Overview

This project demonstrates a complete authentication system with:
- **Backend API**: RESTful API built with Node.js, Express, MongoDB, and JWT authentication
- **Frontend**: Modern React application with Vite, Tailwind CSS, and Framer Motion animations
- **Security**: JWT tokens (access + refresh), password hashing with bcrypt, protected routes
- **UI/UX**: Beautiful glassmorphism design with smooth animations and responsive layout

## 📁 Project Structure

```
simple-project-used-api-beckend-and-frontend/
│
├── backend/                    # Node.js/Express Backend
│   ├── controllers/           # Request handlers
│   │   └── authController.js  # Authentication logic (register, login, profile, etc.)
│   ├── middleware/            # Express middleware
│   │   ├── authMiddleware.js  # JWT token verification
│   │   └── errorMiddleware.js # Global error handler
│   ├── models/                # MongoDB models
│   │   └── User.js            # User schema with password hashing
│   ├── routes/                # API routes
│   │   └── authRoutes.js     # Authentication endpoints
│   ├── utils/                 # Utility functions
│   │   └── asyncHandler.js   # Async error wrapper
│   ├── server.js              # Express server entry point
│   ├── package.json           # Backend dependencies
│   └── README.md              # Backend documentation
│
├── Frontend/                   # React Frontend
│   ├── src/
│   │   ├── api/               # API configuration
│   │   │   └── axios.js       # Axios instance with interceptors
│   │   ├── components/        # Reusable components
│   │   │   ├── ProtectedRoute.jsx      # Route protection wrapper
│   │   │   └── RobotRepairAnimation.jsx # Loading animation
│   │   ├── context/           # React Context
│   │   │   └── AuthContext.jsx # Authentication state management
│   │   ├── pages/             # Page components
│   │   │   ├── Login.jsx      # Login page
│   │   │   ├── Register.jsx   # Registration page
│   │   │   └── Dashboard.jsx  # Protected dashboard
│   │   ├── App.jsx            # Main app component with routing
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles (Tailwind)
│   ├── index.html             # HTML template
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── postcss.config.js      # PostCSS configuration
│   └── README.md              # Frontend documentation
│
├── .gitignore                  # Git ignore rules
└── README.md                   # This file

```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database (MongoDB Atlas)
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **PostCSS** - CSS processing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** (or local MongoDB instance)
- **Git** (for version control)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/JithinGK51/simple-project-used-api-beckend-and-frontend.git
cd simple-project-used-api-beckend-and-frontend
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add the following to `backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your-super-secret-jwt-key-change-in-production
REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
TOKEN_EXPIRES_IN=15m
REFRESH_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd Frontend

# Install dependencies
npm install
```

Update `Frontend/src/api/axios.js` with your backend URL:

```javascript
baseURL: 'http://localhost:5000', // For local development
// or
baseURL: 'https://your-backend-url.onrender.com', // For production
```

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd Frontend
npm run build
npm run preview
```

## 📡 API Endpoints

### Public Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user and get tokens |
| POST | `/api/auth/refresh` | Refresh access token |

### Protected Routes (Require JWT Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/profile` | Get current user profile |
| POST | `/api/auth/logout` | Logout user (invalidate refresh token) |

### Request/Response Examples

**Register:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Login:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Profile (Protected):**
```bash
GET /api/auth/profile
Authorization: Bearer <accessToken>
```

## 🔐 Authentication Flow

1. **Registration**: User creates account → Password hashed → User saved to DB → Tokens generated → Returned to frontend
2. **Login**: User enters credentials → Password verified → Tokens generated → Stored in localStorage
3. **Protected Routes**: Token sent in Authorization header → Middleware verifies token → Request proceeds
4. **Token Refresh**: Access token expires → Frontend uses refresh token → New access token issued
5. **Logout**: Refresh token invalidated → Tokens removed from localStorage

## 🎨 Frontend Features

- ✅ **Modern UI Design**: Glassmorphism effects with gradient backgrounds
- ✅ **Smooth Animations**: Framer Motion powered transitions
- ✅ **Responsive Design**: Mobile-first approach, works on all devices
- ✅ **Protected Routes**: Automatic redirect to login if not authenticated
- ✅ **Token Management**: Automatic token attachment to API requests
- ✅ **Loading States**: Beautiful animated loading spinners
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Form Validation**: Client-side validation with visual feedback

## 🏗️ Architecture Decisions

### Backend Architecture
- **MVC Pattern**: Separation of concerns (Models, Views/Controllers, Routes)
- **Middleware Chain**: Request → Middleware → Controller → Response
- **Error Handling**: Centralized error middleware for consistent error responses
- **Async/Await**: Modern async handling with error wrapper utility

### Frontend Architecture
- **Component-Based**: Reusable React components
- **Context API**: Global authentication state management
- **Route Protection**: Higher-order component pattern for protected routes
- **Axios Interceptors**: Automatic token injection and error handling

## 🔒 Security Features

- ✅ Password hashing with bcrypt (salt rounds: 10)
- ✅ JWT token-based authentication
- ✅ Refresh token mechanism for secure token rotation
- ✅ Protected API routes with middleware
- ✅ CORS configuration for cross-origin requests
- ✅ Environment variables for sensitive data
- ✅ Password validation (minimum 6 characters)
- ✅ Email validation with regex

## 📦 Deployment

### Backend Deployment (Render/Heroku/Vercel)

1. Set environment variables in your hosting platform
2. Build command: `npm install`
3. Start command: `npm start`
4. Ensure MongoDB Atlas connection string is set

### Frontend Deployment (Vercel/Netlify)

1. Build command: `npm run build`
2. Output directory: `dist`
3. Update `axios.js` with production backend URL
4. Deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available for learning purposes.

## 👤 Author

**JithinGK51**
- GitHub: [@JithinGK51](https://github.com/JithinGK51)

## 🙏 Acknowledgments

- Express.js community
- React team
- MongoDB Atlas
- Tailwind CSS
- Framer Motion

---

**Note**: Remember to change all default secrets and connection strings before deploying to production!

