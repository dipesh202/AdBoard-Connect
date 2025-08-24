# 📁 AdBoard Connect - Project Structure

This document explains the complete project structure for easy understanding and navigation.

## 🏗️ Root Directory Structure

```
adboard-connect/
├── 📁 client/                  # React Frontend Application
├── 📁 server/                  # Node.js Backend API
├── 📄 README.md               # Main project documentation
├── 📄 CONTRIBUTING.md         # Development guidelines
├── 📄 DEPLOYMENT.md           # Production deployment guide
├── 📄 CHANGELOG.md            # Version history
├── 📄 PROJECT_STRUCTURE.md    # This file - project organization
├── 📄 package.json            # Root package configuration
└── 📄 .gitignore             # Git ignore rules
```

## 🎨 Frontend Structure (client/)

```
client/
├── 📁 public/                 # Static assets
│   ├── 📁 billboard-images/   # Billboard photos
│   ├── 📁 animated-images/    # UI animations
│   ├── 📁 news-images/        # News article images
│   ├── 📄 index.html          # Main HTML template
│   ├── 📄 manifest.json       # PWA configuration
│   └── 📄 favicon.ico         # Site icon
│
├── 📁 src/                    # Source code
│   ├── 📁 components/         # Reusable React components
│   │   ├── 📄 Header.js       # Navigation header
│   │   ├── 📄 Footer.js       # Site footer
│   │   ├── 📄 BillboardCard.js # Billboard display card
│   │   └── 📄 ...             # Other components
│   │
│   ├── 📁 pages/              # Main application pages
│   │   ├── 📄 Main.js         # Landing page
│   │   ├── 📄 Home.js         # Billboard browsing
│   │   ├── 📄 Login.js        # User authentication
│   │   ├── 📄 Signup.js       # User registration
│   │   ├── 📄 MediaBuyer.js   # Buyer dashboard
│   │   ├── 📄 MediaOwner.js   # Owner dashboard
│   │   ├── 📄 Listings.js     # Billboard listings
│   │   └── 📄 ...             # Other pages
│   │
│   ├── 📁 contexts/           # React Context providers
│   │   ├── 📄 AuthContext.js  # Authentication state
│   │   ├── 📄 BillboardContext.js # Billboard data
│   │   └── 📄 ThemeContext.js # Theme management
│   │
│   ├── 📁 hooks/              # Custom React hooks
│   │   ├── 📄 useAuth.js      # Authentication hook
│   │   └── 📄 useLocalStorage.js # Local storage hook
│   │
│   ├── 📁 utils/              # Utility functions
│   │   ├── 📄 api.js          # API communication
│   │   ├── 📄 helpers.js      # Helper functions
│   │   └── 📄 constants.js    # App constants
│   │
│   ├── 📁 data/               # Static data
│   │   ├── 📄 billboards.js   # Sample billboard data
│   │   └── 📄 cities.js       # City information
│   │
│   ├── 📄 App.js              # Main App component
│   ├── 📄 index.js            # React entry point
│   ├── 📄 main.css            # Global styles
│   └── 📄 App.css             # App-specific styles
│
├── 📄 package.json            # Frontend dependencies
└── 📄 .env.production         # Production environment
```

## 🔧 Backend Structure (server/)

```
server/
├── 📁 models/                 # MongoDB data models
│   ├── 📄 User.js             # User schema
│   ├── 📄 Listing.js          # Billboard listing schema
│   ├── 📄 Booking.js          # Booking schema
│   └── 📄 ContactMessage.js   # Contact form schema
│
├── 📁 routes/                 # API endpoints
│   ├── 📄 auth.js             # Authentication routes
│   ├── 📄 listings.js         # Billboard CRUD operations
│   ├── 📄 bookings.js         # Booking management
│   ├── 📄 contact.js          # Contact form handling
│   ├── 📄 payments.js         # Payment processing
│   └── 📄 analytics.js        # Analytics endpoints
│
├── 📁 middleware/             # Express middleware
│   ├── 📄 auth.js             # JWT authentication
│   ├── 📄 validation.js       # Input validation
│   └── 📄 errorHandler.js     # Error handling
│
├── 📁 public/                 # Static file serving
│   └── 📁 billboard-images/   # Uploaded images
│
├── 📁 utils/                  # Backend utilities
│   ├── 📄 database.js         # Database connection
│   ├── 📄 emailService.js     # Email notifications
│   └── 📄 helpers.js          # Helper functions
│
├── 📄 index.js                # Server entry point
├── 📄 package.json            # Backend dependencies
└── 📄 .env                    # Environment variables
```

## 📋 Key Files Explained

### **Root Level Files**

| File | Purpose |
|------|---------|
| `README.md` | Complete project overview, setup instructions, and features |
| `CONTRIBUTING.md` | Guidelines for developers contributing to the project |
| `DEPLOYMENT.md` | Production deployment instructions for various platforms |
| `CHANGELOG.md` | Version history and feature updates |
| `package.json` | Root package file with development scripts |
| `.gitignore` | Files and directories to exclude from version control |

### **Frontend Key Files**

| File | Purpose |
|------|---------|
| `src/App.js` | Main application component with routing |
| `src/index.js` | React application entry point |
| `src/main.css` | Global styles and responsive design |
| `src/contexts/AuthContext.js` | User authentication state management |
| `src/pages/Home.js` | Main billboard browsing interface |
| `src/components/Header.js` | Navigation and user menu |

### **Backend Key Files**

| File | Purpose |
|------|---------|
| `index.js` | Express server setup and configuration |
| `models/User.js` | User data schema and validation |
| `routes/auth.js` | Login, signup, and authentication endpoints |
| `middleware/auth.js` | JWT token verification |
| `utils/emailService.js` | Email notification system |

## 🚀 Development Workflow

### **1. Starting Development**
```bash
# Install all dependencies
npm run install-deps

# Start both frontend and backend
npm run dev
```

### **2. File Organization Rules**
- **Components**: Reusable UI elements in `client/src/components/`
- **Pages**: Full page components in `client/src/pages/`
- **API Routes**: Backend endpoints in `server/routes/`
- **Database Models**: MongoDB schemas in `server/models/`
- **Styles**: CSS files co-located with components

### **3. Adding New Features**
1. **Frontend**: Create component in appropriate directory
2. **Backend**: Add route and model if needed
3. **Database**: Update schema in models/
4. **Documentation**: Update relevant .md files

## 🔍 Quick Navigation

### **Need to find...**
- **User authentication?** → `client/src/contexts/AuthContext.js` & `server/routes/auth.js`
- **Billboard data?** → `client/src/data/billboards.js` & `server/models/Listing.js`
- **Payment processing?** → `server/routes/payments.js`
- **Email system?** → `server/utils/emailService.js`
- **Responsive design?** → `client/src/main.css`
- **API endpoints?** → `server/routes/` directory

### **Common Tasks**
- **Add new page**: Create in `client/src/pages/` and add route to `App.js`
- **Add API endpoint**: Create in `server/routes/` and import in `index.js`
- **Update database**: Modify schema in `server/models/`
- **Change styling**: Update `client/src/main.css` or component CSS

## 📦 Dependencies Overview

### **Frontend Dependencies**
- **React 18.3.1** - UI framework
- **React Router** - Client-side routing
- **Chart.js** - Analytics charts
- **Axios** - HTTP client

### **Backend Dependencies**
- **Express** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **Razorpay** - Payment processing
- **Nodemailer** - Email service

## 🎯 Best Practices

1. **File Naming**: Use PascalCase for components, camelCase for utilities
2. **Component Structure**: One component per file
3. **API Routes**: Group related endpoints in same file
4. **Environment Variables**: Store sensitive data in .env files
5. **Documentation**: Update this file when adding new directories

---

**This structure ensures easy navigation and understanding for all developers working on AdBoard Connect!** 🚀
