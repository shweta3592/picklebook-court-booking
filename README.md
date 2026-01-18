# PickleBook - Professional Pickleball Court Booking System

## 🚀 Live Application
Production URL: [Will be updated after deployment]

A stunning full-stack web application for pickleball court booking featuring Firebase authentication, advanced booking calendar, and professional glassmorphism design.

## ✨ Features

- 🔐 **Firebase Google Authentication** - Secure sign-in/sign-out system
- 📅 **Advanced Booking Calendar** - 4-step booking process with real-time availability
- 💳 **Dynamic Pricing** - Peak hours (5-9 PM) premium pricing
- 🏓 **Multi-Court Support** - Choose from 4 premium courts
- ⏱️ **Flexible Duration** - 30min, 60min, 90min, 120min options
- 📱 **Fully Responsive** - Perfect on all devices and screen sizes
- � **Professional Glassmorphism UI** - Modern backdrop blur effects
- ⬆️ **Smooth Scroll-to-Top** - With progress ring indicator
- ✅ **Booking Confirmations** - Beautiful success modals
- 🔐 **Secure Authentication** - User accounts with booking history
- 💳 **Payment Integration** - Ready for payment processing
- 📧 **Notifications** - Email and SMS booking confirmations
- 🎯 **Modern Animations** - Floating elements and glow effects

## 🚀 Tech Stack

### Backend (`/backend`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Environment**: dotenv for configuration
- **CORS**: Enabled for frontend communication
- **Port**: 3001

### Frontend (`/frontend`)
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite (fast HMR)
- **Styling**: Tailwind CSS + Custom glassmorphism
- **Design**: Modern UI with animations
- **Port**: 5173

## 🎯 API Endpoints

- `GET /` - API welcome message
- `GET /api/health` - Health check endpoint
- `GET /api/courts/availability?date=YYYY-MM-DD` - Get court availability
- `POST /api/bookings` - Create new booking

## 🛠️ Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Project1
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   🔗 Backend runs at: http://localhost:3001

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   🔗 Frontend runs at: http://localhost:5173

## 📦 Project Structure

```
Project1/
├── backend/
│   ├── index.js          # Express server
│   ├── package.json      # Backend dependencies
│   ├── .env             # Environment variables
│   └── node_modules/
└── frontend/
    ├── src/
    │   ├── App.tsx       # Main React component
    │   ├── main.tsx      # App entry point
    │   └── index.css     # Tailwind + Custom styles
    ├── package.json      # Frontend dependencies
    ├── vite.config.js    # Vite configuration
    ├── tailwind.config.js # Tailwind configuration
    └── node_modules/
```

## 🎨 Design Features

### Glassmorphism Elements
- Backdrop blur effects
- Semi-transparent cards
- Smooth hover animations
- Floating background elements

### Modern UI Components
- Animated buttons with glow effects
- Responsive grid layouts
- Interactive hover states
- Gradient backgrounds

### Animations
- Floating elements (CSS keyframes)
- Scale transforms on hover
- Smooth color transitions
- Glow effects on interactive elements

## 🔧 Available Scripts

### Backend
- `npm start` - Production server
- `npm run dev` - Development with nodemon

### Frontend
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview production build

## 🌐 Deployment Options

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Render, Heroku, Railway
- **Database**: Supabase, PlanetScale, PostgreSQL
- **CI/CD**: GitLab CI/CD, GitHub Actions

## 📋 Next Steps

1. **User Authentication** - JWT-based login system
2. **Database Integration** - PostgreSQL with booking tables
3. **Payment Processing** - Stripe integration
4. **Admin Dashboard** - Court management interface
5. **Mobile App** - React Native version
6. **Real-time Updates** - WebSocket integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

---

Built with ❤️ using modern web technologies and glassmorphism design principles.