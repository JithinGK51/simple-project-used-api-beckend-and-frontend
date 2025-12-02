# React + Vite Frontend with Authentication

A complete frontend application built with React and Vite that connects to your backend API at `https://backend-o421.onrender.com/`.

## Features

✅ User Registration with auto-login 
✅ User Login with JWT authentication
✅ Beautiful Dashboard with user data  
✅ JWT token handling (accessToken + refreshToken in localStorage)  
✅ Protected routes with animated loading screens
✅ **Stunning Modern UI** with Tailwind CSS + Glassmorphism
✅ **Smooth Animations** with Framer Motion
✅ Loading states with beautiful spinners
✅ Error messages with animated alerts
✅ Hover effects and button animations
✅ Page transitions and fade-in effects
✅ Responsive design for all screen sizes  

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Modern utility-first styling
- **Framer Motion** - Smooth animations and transitions

## Project Structure

```
Frontend/
├── public/
├── src/
│   ├── api/
│   │   └── axios.js          # Axios instance with backend URL
│   ├── components/
│   │   └── ProtectedRoute.jsx # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.jsx    # Authentication context
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   ├── Register.jsx       # Registration page
│   │   └── Dashboard.jsx      # Dashboard page
│   ├── App.jsx                # Main app with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

This will install:
- React & React DOM
- React Router DOM
- Axios
- Tailwind CSS
- **Framer Motion** (for animations)

### 2. Run Development Server

```bash
npm run dev
```

The app will run at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## API Endpoints Used

The frontend connects to these backend endpoints:

- `POST /api/auth/register` - Create a new user account (returns accessToken & refreshToken)
- `POST /api/auth/login` - Login and get JWT token (returns accessToken & refreshToken)
- `GET /api/auth/profile` - Get current user data (requires JWT token in Authorization header)

### API Response Format

**Register/Login Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "_id": "...",
    "name": "...",
    "email": "..."
  }
}
```

**Profile Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "...",
    "email": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

## How It Works

### Authentication Flow

1. **Registration**: User fills the registration form → Data sent to `/register` → Success message → Redirect to login
2. **Login**: User enters credentials → Data sent to `/login` → JWT token received → Token saved to localStorage → User data fetched → Redirect to dashboard
3. **Dashboard Access**: Token automatically attached to requests via Axios interceptor → User data displayed
4. **Logout**: Token removed from localStorage → User redirected to login

### Protected Routes

The `ProtectedRoute` component checks if the user is authenticated:
- If authenticated: Shows the requested page
- If not authenticated: Redirects to login page
- While loading: Shows loading spinner

### Token Management

JWT tokens are:
- Stored in `localStorage` after login
- Automatically attached to all API requests via Axios interceptor
- Removed on logout

## Customization

### Change Backend URL

Edit `src/api/axios.js`:

```javascript
const api = axios.create({
  baseURL: 'YOUR_BACKEND_URL',
  // ...
});
```

### Modify Styles

The app uses Tailwind CSS with modern glassmorphism effects. Customize:
- `tailwind.config.js` - Tailwind configuration
- Component files - Individual component styles
- Gradient backgrounds: `bg-gradient-to-br from-[color] to-[color]`
- Glassmorphism: `backdrop-blur-xl bg-white/10 border border-white/20`
- Animations: Modify Framer Motion variants in component files

## Troubleshooting

### CORS Issues

If you get CORS errors, make sure your backend allows requests from your frontend origin.

### Token Expired

If the token expires, the user will be automatically redirected to login. You can implement token refresh logic in `src/api/axios.js` response interceptor.

### API Errors

Check the browser console for detailed error messages. The app displays user-friendly error messages for common issues.

## 🎨 UI/UX Features

### Modern Design Elements
- **Glassmorphism** - Frosted glass effect with backdrop blur
- **Gradient Backgrounds** - Vibrant multi-color gradients
- **Smooth Animations** - Framer Motion powered transitions
- **Hover Effects** - Interactive button and card animations
- **Loading States** - Beautiful animated spinners
- **Responsive** - Mobile-first design

### Animation Details
- **Page Entry** - Fade in and slide up animations
- **Form Inputs** - Scale on focus with smooth transitions
- **Buttons** - Scale and shadow effects on hover/tap
- **Cards** - Lift animation on hover
- **Background** - Animated gradient blobs
- **Loading** - Rotating spinners with pulsing dots

### Color Schemes
- **Register Page** - Indigo → Purple → Pink gradient
- **Login Page** - Purple → Pink → Red gradient  
- **Dashboard** - Cyan → Blue → Purple gradient

## License

This project is open source and available for learning purposes.

