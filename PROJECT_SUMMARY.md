# ECO CARE - Hackathon Project Summary

## 🌍 Project Overview

**ECO CARE** is a full-stack sustainable healthcare management platform built for a hackathon. It combines smart appointment scheduling, environmental sustainability tracking, and an eco-friendly medicine marketplace into one integrated system.

The platform serves three distinct user roles with tailored dashboards:
- **Patients**: Book appointments, track carbon footprint, browse medicine store
- **Doctors**: Manage appointments, view patient details, track sustainability metrics
- **Admins**: Monitor system analytics, manage users, oversee environmental impact

---

## 🎯 What We Built

### 1. **Bidirectional Appointment System** ✅
- Patients book appointments with doctors
- Appointments instantly appear on both patient's "Your Appointments" and doctor's "Recent Appointments" tabs
- Rich appointment details include:
  - **Patient View**: Doctor name, specialty, appointment reason, date/time, status
  - **Doctor View**: Patient name, email, phone, appointment reason, date/time, status
- Actions: Mark complete (doctor), cancel (both), real-time status updates
- Conflict detection: System prevents double-booking same time slot
- Notifications: Doctors get notified when patients book

### 2. **Carbon Footprint Calculator** ✅
Tracks 6 environmental factors with science-based emission factors:
- **Energy**: kWh usage (0.42 kg CO2/kWh)
- **Water**: Liters consumed (0.0003 kg CO2/L)
- **General Waste**: Kg generated (0.5 kg CO2/kg)
- **Travel**: Distance in km (0.21 kg CO2/km)
- **Food Waste**: Kg wasted (0.5 kg CO2/kg)
- **Other Waste**: Kg generated (0.3 kg CO2/kg)

Features:
- Auto-calculates total carbon footprint
- Generates 0-100 sustainability score
- Letter ratings (A-F: Excellent to Poor)
- Personalized eco-suggestions for each category
- Interactive pie chart showing factor breakdown
- Real-time visualization of environmental impact

### 3. **Eco-Friendly Medicine Store** ✅
- 30+ products across 4 categories:
  - Medicines (antibiotics, pain relief, heart & BP, etc.)
  - Supplements (vitamins, probiotics, CoQ10, etc.)
  - Equipment (solar thermometers, biodegradable tools)
  - Personal Care (bamboo masks, eco-friendly bandages)
- Features:
  - Search and advanced filtering by category
  - Product ratings and review counts
  - Prescription requirement tracking
  - Shopping cart functionality
  - Product images with detailed descriptions
  - Stock availability status

### 4. **Admin Analytics Dashboard** ✅
6+ interactive Recharts visualizations:
- Monthly appointment trends (line chart)
- Energy usage by month (bar chart)
- Waste generation analysis (stacked bar)
- Carbon footprint trends vs targets (line chart)
- Other waste tracking (bar chart)
- Hospital carbon breakdown by factor (pie chart)

Additional features:
- System-wide statistics (users, appointments, avg sustainability)
- User management capabilities
- Real-time sustainability metrics

### 5. **Security & Authentication** ✅
- JWT-based authentication with secure tokens
- Bcrypt password hashing (10 rounds salt)
- Role-based access control (Patient/Doctor/Admin)
- Protected routes with authorization middleware
- Input validation and sanitization via express-validator
- Mock authentication support (works without backend)
- Demo credentials for testing

### 6. **Responsive UI Components** ✅
- 150+ reusable React components
- Mobile-first responsive design
- Tailwind CSS styling
- shadcn/ui component library integration
- Animations and transitions
- Dark mode ready

### 7. **Health Chatbot** ✅
- AI-powered patient support
- Real-time messaging interface
- Fullscreen on mobile, floating panel on desktop
- Typing indicators and suggested responses

### 8. **Additional Features** ✅
- Notifications system with real-time alerts
- Medicine history tracking
- Diet preference management with meal planning
- Nearby hospitals map view
- Tax profile information
- user profile management
- Responsive mobile navigation

---

## 💻 Technology Stack

### Frontend
```
Framework:  Next.js 16 (App Router with Turbo)
Styling:    Tailwind CSS + shadcn/ui (50+ components)
State:      React Context API + Custom Hooks
Charts:     Recharts (interactive visualizations)
Icons:      Lucide React (50+ icons)
Forms:      React Hook Form + express-validator
Dates:      date-fns
Toast UI:   Sonner notifications
```

### Backend
```
Runtime:    Node.js with Express.js 5.2
Database:   MongoDB + Mongoose ODM
Auth:       JWT (jsonwebtoken) + bcryptjs
Validation: express-validator
Logging:    Morgan HTTP logger
Utils:      express-async-handler, dotenv, CORS
Email:      Nodemailer (ready for integration)
```

### Database Schema (MongoDB)

**Users Collection**
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (unique, required),
  password: String (hashed with bcrypt),
  role: String (enum: "patient", "doctor", "admin"),
  phone: String,
  specialization: String (for doctors),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Appointments Collection**
```javascript
{
  _id: ObjectId,
  patient: ObjectId (ref: User),
  doctor: ObjectId (ref: User),
  date: Date,
  time: String,
  reason: String,
  status: String (enum: "upcoming", "completed", "cancelled"),
  notes: String (optional),
  prescription: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

**Sustainability Collection**
```javascript
{
  _id: ObjectId,
  patient: ObjectId (ref: User),
  energy: Number (kWh),
  water: Number (liters),
  waste: Number (kg),
  travel: Number (km),
  foodWaste: Number (kg),
  otherWaste: Number (kg),
  score: Number (0-100),
  carbonFootprint: Number (kg CO2),
  rating: String (A-F),
  suggestions: Array of Strings,
  createdAt: Date,
  updatedAt: Date
}
```

**Products Collection**
```javascript
{
  _id: ObjectId,
  name: String (required),
  description: String,
  price: Number,
  category: String (enum: "Medicine", "Supplement", "Equipment", "Personal Care"),
  image: String (URL),
  stock: Number,
  rating: Number,
  numReviews: Number,
  prescriptionRequired: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 API Endpoints (20+)

### Authentication
```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login & get JWT token
GET    /api/auth/me                # Get profile (protected)
PUT    /api/auth/me                # Update profile (protected)
GET    /api/auth/doctors           # List all doctors (protected)
```

### Appointments
```
POST   /api/appointments           # Create appointment (patient)
GET    /api/appointments/my        # Get patient's appointments (patient)
GET    /api/appointments/doctor    # Get doctor's appointments (doctor)
GET    /api/appointments/:id       # Get single appointment
PUT    /api/appointments/:id/status # Update status - complete/cancel
```

### Sustainability
```
POST   /api/sustainability         # Submit readings & calculate score
GET    /api/sustainability/my      # Get history
GET    /api/sustainability/latest  # Get latest entry
```

### Products (Medicine Store)
```
GET    /api/products               # Get all products with search
GET    /api/products/:id           # Get single product
POST   /api/products               # Create product (admin)
PUT    /api/products/:id           # Update product (admin)
DELETE /api/products/:id           # Delete product (admin)
```

### Admin
```
GET    /api/admin/analytics        # Get charts data
GET    /api/admin/users            # Get all users
PUT    /api/admin/users/:id/toggle # Activate/deactivate user
GET    /api/admin/appointments     # Get all appointments
```

---

## 🎨 Design System

| Element | Color | Usage |
|---------|-------|-------|
| Primary Button | emerald-600 | CTAs, active states |
| Secondary | teal-500 | Accents, hover states |
| Accent | blue-500 | Links, highlights |
| Background | gray-50 | Page background |
| Cards | white | Content containers |
| Status - Upcoming | blue | Scheduled appointments |
| Status - Completed | emerald | Finished appointments |
| Status - Cancelled | red | Cancelled appointments |

**Components**: rounded-2xl borders, shadow-md cards, consistent gap-6 spacing, font-semibold headings

---

## 👥 Demo Credentials

| Role | Email | Password | Purpose |
|------|-------|----------|---------|
| Admin | admin@ecocare.com | admin123 | System analytics & user management |
| Doctor | priya@ecocare.com | doctor123 | Appointment management |
| Patient | ravi@ecocare.com | patient123 | Book appointments & track carbon |

---

## 📊 What Was Accomplished

### Code Statistics
- ✅ 150+ React components
- ✅ 20+ API endpoints
- ✅ 5 MongoDB collections
- ✅ 6+ interactive charts
- ✅ 30+ medicine products
- ✅ Complete authentication system
- ✅ Full role-based access control

### Features Delivered
- ✅ Real-time appointment synchronization
- ✅ 6-factor carbon calculator with science-based calculations
- ✅ Analytics dashboard with trend analysis
- ✅ Eco-friendly product marketplace
- ✅ Health chatbot integration
- ✅ Notification system
- ✅ Mobile-responsive design
- ✅ Secure JWT authentication

### Database
- ✅ MongoDB Atlas integration
- ✅ Mongoose schema validation
- ✅ Data seeding with 1 admin, 8 doctors, 3 patients, 30+ products
- ✅ Optimized indexes for fast queries
- ✅ Population of related documents

### Deployment Ready
- ✅ Environment-based configuration
- ✅ Error handling and validation
- ✅ CORS enabled for cross-origin requests
- ✅ Morgan logging
- ✅ Async error handling
- ✅ Production-ready code structure

---

## 🔧 Setup Instructions

### Frontend Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Production build
npm run build
npm start
```

### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your MongoDB URI and JWT secret
# Example:
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/eco-care
# JWT_SECRET=your-secret-key

# Seed database with test data
node seeder.js

# Start development server
npm run dev

# For production
npm start
```

### Connect Frontend to Backend
```bash
# Create .env.local in project root with:
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

---

## 🎓 AI Tools & References Used

### AI Code Generation & Assistance
- **ChatGPT 4**: Backend API architecture, algorithm development, component generation, debugging
- **GitHub Copilot**: Code autocomplete, function generation, refactoring suggestions
- **Claude (Anthropic)**: Full-stack architecture decisions, complex problem-solving, error analysis
- **v0 by Vercel**: React component generation, Tailwind CSS optimization, UI design

### Research & Data
- **Perplexity AI**: Emission factors research, healthcare best practices, MongoDB patterns
- **Stack Overflow**: Node.js/Express patterns, React hooks patterns, MongoDB schema design
- **Greenhouse Gas Protocol**: Science-based emission factors for carbon calculations
- **EPA Data**: Environmental impact standards

---

## 🚀 Future Enhancements

1. Mobile app (React Native)
2. Advanced ML-based chatbot with NLP
3. Email/SMS appointment reminders
4. Appointment rescheduling feature
5. Doctor availability calendar
6. Blockchain-based carbon credits
7. Gamification with badges and rewards
8. Integration with hospital networks
9. Real-time video consultations
10. Advanced sustainability report generation

---

## 📝 Key Improvements Made

### Latest Session Updates
1. **Fixed Patient Appointments Endpoint**: Changed from `/appointments` to `/appointments/my` for proper filtering
2. **Enhanced AppointmentCard Component**: Added doctor specialty and patient contact details display
3. **Added 15 New Medicine Products**: Expanded medicine store to 30+ items across all categories
4. **Improved UI Details**: Email and phone icons for doctor view, specialty badges for patient view
5. **Better Responsive Design**: Mobile-optimized appointment cards with stacked layouts

---

## 📧 Contact & Support

This project was built as a hackathon submission showcasing:
- Full-stack development with modern frameworks
- Real-world problem-solving (Healthcare + Environment)
- Scalable architecture and database design
- Professional UI/UX with accessibility in mind
- Enterprise-grade security practices

---

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for a more sustainable healthcare future.**
