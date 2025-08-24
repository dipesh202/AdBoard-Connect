# AdBoard Connect - Billboard Advertising Platform

## 🎯 Project Overview

AdBoard Connect is a comprehensive billboard/hoarding advertising platform that bridges brands with billboard owners. Built with modern React frontend and Node.js backend, it provides a complete solution for billboard advertising management.

## ✨ Key Features

### 🔐 **Multi-Role Authentication System**
- **Media Buyers**: Browse, compare, and book billboards
- **Media Owners**: List and manage billboard properties
- **Administrators**: Platform management and analytics

### 📊 **Core Functionality**
- **Billboard Listings**: Browse 25+ premium billboard locations across Indian cities
- **Advanced Search & Filtering**: Location, price, size, rating-based filters
- **Booking System**: Complete cart functionality with secure payments
- **Comparison Tool**: Side-by-side billboard analysis
- **Bookmarking System**: Save favorite listings
- **Analytics Dashboard**: Performance tracking and reporting
- **News Section**: Industry updates and insights
- **Contact System**: Direct communication with owners

### 💳 **Payment Integration**
- **Razorpay Integration**: Secure online payments
- **Order Management**: Complete booking lifecycle
- **Payment Verification**: Secure transaction processing

### 🎨 **User Experience**
- **Dark/Light Mode**: Theme switching support
- **Responsive Design**: Mobile-first approach
- **Progressive Web App**: App-like experience
- **Image Optimization**: Fast loading with proxy server
- **Performance Optimized**: Lazy loading and caching

## 🏗️ Technical Architecture

### **Frontend (React 18.3.1)**
```
client/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Main application pages
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── data/               # Static data and configurations
│   └── contexts/           # React context providers
```

### **Backend (Node.js/Express)**
```
server/
├── models/                 # MongoDB schemas
{{ ... }}
├── routes/                 # API endpoints
├── middleware/             # Authentication & validation
└── public/                 # Static assets
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/adboard-connect.git
cd adboard-connect
```

2. **Install all dependencies**
```bash
npm run install-deps
```

3. **Environment Setup**

Create `.env` file in server directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PORT=5000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

4. **Start Development**
```bash
# Start both frontend and backend
npm run dev
```

5. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📱 Application Pages

### **Public Pages**
- `/` - Landing page with project overview
- `/home` - Main billboard browsing interface
- `/about` - Company information
- `/news` - Industry news and updates
- `/contact` - Contact form
- `/login` - User authentication
- `/signup` - User registration

### **Protected Pages (Buyers)**
- `/listings` - Advanced billboard search
- `/cart` - Booking cart management
- `/bookmarks` - Saved billboard listings
- `/dashboard` - User dashboard
- `/media-buyer` - Buyer-specific features

### **Protected Pages (Owners)**
- `/owner-dashboard` - Owner management panel
- `/media-owner` - Owner-specific features

### **Admin Pages**
- `/admin` - Administrative dashboard

## 🎨 Design System

### **Color Palette**
- **Primary Blue**: #1e3cff (Brand color)
- **Secondary Teal**: #00eaff (Accent color)
- **Orange Accent**: #ff6b35 (Call-to-action)
- **Dark Theme**: #0a0d1f (Background)
- **Light Theme**: #ffffff (Background)

### **Typography**
- **Primary Font**: Inter
- **Secondary Font**: Montserrat
- **Fallback**: Arial, sans-serif

## 🔧 API Endpoints

### **Authentication**
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/me` - Get current user

### **Listings**
- `GET /api/listings` - Get all listings with filters
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create new listing (owners)
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing

### **Bookings**
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `PUT /api/bookings/:id` - Update booking status

### **Payments**
- `POST /api/create-order` - Create Razorpay order
- `POST /api/verify-payment` - Verify payment

### **Analytics**
- `GET /api/analytics/dashboard` - Get dashboard data
- `GET /api/analytics/reports` - Generate reports

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcryptjs implementation
- **CORS Protection**: Cross-origin request security
- **Input Validation**: Comprehensive data validation
- **Environment Variables**: Secure configuration management

## 📊 Database Schema

### **User Model**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['buyer', 'owner', 'admin'],
  createdAt: Date
}
```

### **Listing Model**
```javascript
{
  title: String,
  location: String,
  price: Number,
  image: String,
  description: String,
  mediaType: String,
  size: String,
  owner_id: String,
  reviews_count: Number,
  avg_rating: Number,
  createdAt: Date
}
```

### **Booking Model**
```javascript
{
  user: ObjectId (ref: User),
  listing: ObjectId (ref: Listing),
  startDate: Date,
  endDate: Date,
  status: ['pending', 'confirmed', 'cancelled'],
  createdAt: Date
}
```

## 🚀 Production Deployment

### **Build for Production**
```bash
# Frontend build
cd client
npm run build

# Backend is production-ready
cd server
npm start
```

### **Environment Setup**
- Set `NODE_ENV=production`
- Configure MongoDB Atlas
- Set up Razorpay production keys
- Configure domain and SSL

### **Deployment Checklist**
- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] Payment gateway tested
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Performance optimized
- [ ] Error monitoring setup

## 📈 Performance Optimizations

- **Image Optimization**: Sharp-based image processing
- **Lazy Loading**: Components and images
- **Code Splitting**: Route-based splitting
- **Caching**: Browser and server-side caching
- **Compression**: Gzip compression enabled
- **Bundle Optimization**: Webpack optimizations

## 🧪 Testing

### **Manual Testing Checklist**
- [ ] User registration/login
- [ ] Billboard browsing and filtering
- [ ] Booking flow
- [ ] Payment processing
- [ ] Dashboard functionality
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

## 📞 Support & Maintenance

### **Common Issues**
1. **Build Errors**: Check Node.js version compatibility
2. **Database Connection**: Verify MongoDB URI
3. **Payment Issues**: Check Razorpay configuration
4. **Image Loading**: Verify image proxy server

### **Monitoring**
- Application performance
- Database queries
- Payment transactions
- User activity
- Error rates

## 🎯 Future Enhancements

- **Mobile App**: React Native implementation
- **Advanced Analytics**: ML-based insights
- **Geolocation**: Location-based recommendations
- **Real-time Chat**: Owner-buyer communication
- **API Integration**: Third-party billboard data
- **Multi-language**: Internationalization support

## 📄 License

This project is proprietary software developed for client delivery.

---

**AdBoard Connect** - Bridging Brands with Billboards 🎯

For technical support or questions, please contact the development team.
