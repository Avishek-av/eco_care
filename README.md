# ECO CARE - Sustainable Healthcare Management Platform

> A comprehensive full-stack healthcare solution integrating appointment management, carbon footprint tracking, and eco-friendly product marketplace.

## 🌍 What is ECO CARE?

ECO CARE is an innovative healthcare platform designed for the modern, environmentally-conscious patient. It combines:
- **Smart Appointment Booking** - Real-time appointment scheduling with doctors
- **Carbon Footprint Calculator** - 6-factor environmental tracking (Energy, Water, Waste, Travel, Food Waste, Other Waste)
- **Sustainability Analytics** - Real-time dashboards for tracking environmental impact
- **Eco-Friendly Medicine Store** - 30+ sustainable healthcare products
- **Health Chatbot** - AI-powered patient support
- **Role-Based Access** - Tailored dashboards for Patients, Doctors, and Admins

---

## 🎯 Project Overview

ECO CARE is a role-based healthcare platform where:
- **Patients** book appointments with doctors, track their carbon footprint, and access eco-friendly medicines
- **Doctors** manage their appointment schedule, view patient details, and complete/cancel appointments
- **Admins** monitor system-wide analytics, user management, and sustainability metrics

The platform uniquely integrates environmental sustainability scoring directly into healthcare workflows, encouraging both patients and providers to make eco-conscious healthcare decisions.

---

## ✨ Core Features Built

### 🏥 Appointment Management (Bidirectional Sync)
- ✅ Patients book appointments with doctors
- ✅ Real-time synchronization: Appointments appear on both patient and doctor dashboards
- ✅ Rich appointment details: Patient contact info visible to doctors, doctor specialty visible to patients
- ✅ Status management: Upcoming → Completed/Cancelled
- ✅ Time slot conflict detection
- ✅ Instant notifications for doctors when patients book

### 🌱 Carbon Footprint Calculator
- ✅ Track 6 environmental factors:
  - Energy usage (kWh) - 0.42 kg CO2/kWh
  - Water consumption (L) - 0.0003 kg CO2/L
  - General waste (kg) - 0.5 kg CO2/kg
  - Travel distance (km) - 0.21 kg CO2/km
  - Food waste (kg) - 0.5 kg CO2/kg
  - Other waste (kg) - 0.3 kg CO2/kg
- ✅ Auto-calculate carbon footprint scores (0-100)
- ✅ A-F rating system (Excellent/Good/Average/Poor)
- ✅ Personalized eco-suggestions for all 6 categories
- ✅ Interactive pie charts and breakdowns

### 💊 Eco-Friendly Medicine Store
- ✅ 30+ products across 4 categories (Medicine, Supplement, Equipment, Personal Care)
- ✅ Advanced search and filtering
- ✅ Product ratings and reviews
- ✅ Prescription requirement tracking
- ✅ Shopping cart functionality
- ✅ Product images and detailed descriptions

### 📊 Admin Analytics Dashboard
- ✅ 6+ interactive charts using Recharts:
  - Monthly appointment trends
  - Energy usage by month
  - Waste generation analysis
  - Carbon footprint trends
  - Hospital carbon breakdown
  - Other waste tracking
- ✅ System-wide statistics
- ✅ User management capabilities
- ✅ Sustainability metrics tracking

### 🔐 Security & Authentication
- ✅ JWT-based authentication
- ✅ Bcrypt password hashing (10 rounds)
- ✅ Role-based access control (Patient/Doctor/Admin)
- ✅ Protected routes with authorization middleware
- ✅ Input validation and sanitization

### 🤖 Additional Features
- ✅ Health chatbot for patient support
- ✅ Real-time notifications system
- ✅ Medicine history tracking
- ✅ Diet preference management
- ✅ Responsive design (Mobile/Tablet/Desktop)
- ✅ Dark mode support ready

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | Next.js 16 (App Router with Turbo) |
| Styling | Tailwind CSS + shadcn/ui (50+ components) |
| State Management | React Context API + Custom Hooks |
| Charts & Visualization | Recharts (6+ interactive charts) |
| Icons | Lucide React (50+ icons) |
| Form Handling | React Hook Form + express-validator |
| Backend Runtime | Node.js with Express.js 5.2 |
| Database | MongoDB + Mongoose ODM |
| Authentication | JWT (jsonwebtoken) + bcryptjs |
| Input Validation | express-validator with middleware |
| Logging | Morgan HTTP logger |
| Async Handling | express-async-handler |
| Email Ready | Nodemailer integration |
| Environment Config | dotenv

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary Color | emerald-600 | Buttons, active states, headers |
| Secondary Color | teal-500 | Accents, hover states |
| Accent Color | blue-500 | Links, highlights |
| Background | gray-50 | Page background |
| Cards | white, rounded-2xl, shadow-md | Content containers |
| Typography | font-semibold headings, gray-700 body | Hierarchy |
| Spacing | gap-6 consistent | Layout consistency |

All components follow the "emerald green" theme matching ECO CARE's environmental focus.

---

## 📱 Dashboard Components

### Patient Dashboard
```
✓ Stats: Upcoming Appointments, Completed, Carbon Saved, Sustainability Score
✓ Appointment Booking: Doctor dropdown, date/time picker, reason input
✓ Your Appointments: List with doctor info, dates, status, cancel action
✓ Available Specialists: Browse and select doctors
✓ Sustainability Tracker: 6-factor form, score calculation, suggestions
✓ Carbon Breakdown: Pie chart, category grid, rating, tips
✓ Health Chatbot: AI support for health questions
✓ Nearby Hospitals: Map view and hospital information
✓ Medicine Store: Browse eco-friendly products
```

### Doctor Dashboard
```
✓ Stats: Total Patients, Today's Appointments, Completed, Pending
✓ Recent Appointments: Patient list with contact details
✓ Appointment Actions: Mark complete, cancel, view patient info
✓ Notifications: New booking alerts with patient details
✓ Organization Sustainability: Eco-impact tracking
✓ Analytics: Carbon footprint trends and waste data
```

### Admin Dashboard
```
✓ Stats: Total Users, Doctors, Appointments, Avg Sustainability Index
✓ Charts: 6+ interactive Recharts visualizations
✓ User Management: Activate/deactivate users
✓ Appointment Monitoring: System-wide appointment tracking
✓ Analytics: Trends, patterns, organizational metrics
✓ Sustainability Reports: Carbon tracking and impact analysis
```

---

## 💾 Database Schema (MongoDB)

---

## File Structure

### Frontend (`/`)

```
app/
  page.tsx                    # Landing page (public)
  layout.tsx                  # Root layout with AuthProvider
  globals.css                 # Theme tokens and base styles
  login/page.tsx              # Login page with one-tap demo credentials
  register/page.tsx           # Register page with role selector
  patient/page.tsx            # Patient dashboard (protected: patient)
  doctor/page.tsx             # Doctor dashboard (protected: doctor)
  admin/page.tsx              # Admin dashboard (protected: admin)

components/
  landing/
    Navbar.tsx                # Fixed top nav, anchor links, mobile menu
    HeroSection.tsx           # Hero with heading, subtitle, CTAs, trust stats
    FeatureCard.tsx           # Reusable card (icon, title, desc, 4 color variants)
    ImpactStats.tsx           # Animated counters on scroll (IntersectionObserver)
    Footer.tsx                # 4-column footer with brand, links, resources, contact

  auth/
    AuthCard.tsx              # Reusable auth layout wrapper
    InputField.tsx            # Styled input with label and icon
    RoleSelector.tsx          # Visual 3-option role picker (patient/doctor/admin)
    ProtectedRoute.tsx        # Route guard (checks auth + allowed roles)

  dashboard/
    Sidebar.tsx               # Emerald sidebar, role-specific nav, user info, logout
    Topbar.tsx                # Header with search, notification dropdown, user profile dropdown
    StatCard.tsx              # Reusable stat card with icon, value, trend indicator
    AppointmentCard.tsx       # Appointment info with status badge, cancel/complete actions
    AnalyticsChart.tsx        # Recharts wrapper (line + bar charts, dual data keys)
    SustainabilityForm.tsx    # Form: energy, water, waste, travel, food waste, other waste inputs
    SustainabilityResult.tsx  # Animated score circle, carbon breakdown, pie chart, rating, suggestions

  layouts/
    DashboardLayout.tsx       # Responsive layout: collapsible sidebar + topbar + content

context/
  AuthContext.tsx              # Auth state, login/register/logout, mock + real backend support
```

### Backend (`/backend`)

```
backend/
  package.json                # Dependencies and scripts
  .env.example                # Environment variable template
  server.js                   # Express entry point (CORS, morgan, routes, error handler)
  seeder.js                   # Database seeder with test data

  config/
    db.js                     # Mongoose connection

  models/
    User.js                   # name, email, password (bcrypt), role, specialization, isActive
    Appointment.js            # patient/doctor (ObjectId refs), date, time, reason, status, notes
    Sustainability.js         # energy, water, waste, travel, foodWaste, otherWaste, score, carbonFootprint, rating, suggestions

  middleware/
    authMiddleware.js         # JWT Bearer token verification
    roleMiddleware.js         # Role-based access control
    validate.js               # express-validator error formatter

  controllers/
    authController.js         # register, login, getMe, updateProfile, getDoctors
    appointmentController.js  # create, getMyAppointments, getDoctorAppointments, updateStatus
    sustainabilityController.js # submit (auto-calculates score/carbon/rating), getMy, getLatest
    adminController.js        # getAllUsers, toggleUserStatus, getAllAppointments, getAnalytics

  routes/
    authRoutes.js             # POST /register, /login | GET /me, /doctors | PUT /me
    appointmentRoutes.js      # POST / | GET /my, /doctor, /:id | PUT /:id/status
    sustainabilityRoutes.js   # POST / | GET /my, /latest
    adminRoutes.js            # GET /analytics, /users, /appointments | PUT /users/:id/toggle

  utils/
    generateToken.js          # JWT token generator
    sustainabilityCalc.js     # Carbon footprint calculation engine with real emission factors
```

---

## Features Built

### Member 1 - Landing Page & Public UI

- **Navbar** - Fixed top navigation with smooth-scroll anchor links (#features, #impact, #cta), Login/Register buttons, and a collapsible mobile hamburger menu.
- **Hero Section** - Full-width hero with bold heading, descriptive subtitle, two CTAs (Get Started / Login), and a row of trust statistics.
- **Feature Cards** - 4 cards in a responsive grid: Smart Appointments, Sustainability Tracking, Carbon Monitoring, Analytics Dashboard. Each has an icon, title, description, and color variant.
- **Impact Statistics** - 3 animated counters (CO2 Reduced, Sustainable Appointments, Eco Score) that animate from 0 when they scroll into view using IntersectionObserver.
- **CTA Section** - Emerald-700 banner with heading, description, and two action buttons (Create Account / Login).
- **Footer** - 4-column layout: brand + tagline, platform links, resources, and contact info.

### Member 2 - Authentication & Role Handling

- **AuthContext** - Full auth state management via Context API. Stores user, token, role, loading, error. Provides login, register, logout, clearError. Supports both mock auth (no backend needed) and real backend (set NEXT_PUBLIC_API_URL env var).
- **Login Page** - Email/password form with validation, error display, and one-tap demo credential buttons for Admin/Doctor/Patient.
- **Register Page** - Name, email, password, confirm password fields with client-side validation + a visual role selector (Patient/Doctor/Admin).
- **ProtectedRoute** - Wrapper component that checks if user is authenticated and has an allowed role. Redirects to /login if not authenticated, or back to their role dashboard if they access an unauthorized route.
- **Role-Based Redirect** - After login/register, users are automatically redirected to their role-specific dashboard (/patient, /doctor, /admin).

### Member 3 - Patient Dashboard

- **Stats Row** - 4 stat cards: Upcoming Appointments, Completed, Carbon Saved, Sustainability Score.
- **Appointment Booking** - Form with doctor dropdown, date picker, time slot, reason field. Creates new appointments in the list.
- **Appointment List** - Shows all appointments with doctor info, date/time, status badge (Scheduled/Completed/Cancelled), and cancel action.
- **Sustainability Tracker** - Submit form with energy (kWh), water (liters), waste (kg), travel (km), food waste (kg), and other waste (kg) inputs. Shows animated score circle, 6-category carbon breakdown grid, interactive pie chart showing percentage contribution of each factor, letter rating (Excellent/Good/Average/Poor), and personalized eco-suggestions for all 6 categories.

### Member 4 - Doctor Dashboard

- **Stats Row** - 4 stat cards: Total Patients, Today's Appointments, Completed, Pending.
- **Today's Appointments** - Live list of today's appointments with patient info, time, status. Mark Complete and Cancel action buttons.
- **Appointment History** - Full past appointment list showing all interactions.

### Member 5 - Admin Dashboard

- **Stats Row** - 4 stat cards: Total Users, Doctors, Appointments, Avg Sustainability Index.
- **Analytics Charts** - 6 Recharts visualizations:
  - Monthly Appointments (line chart with completed overlay)
  - Energy Usage by Month (bar chart)
  - Waste Generation - All Types: General Waste + Food Waste stacked bar chart
  - Carbon Footprint Trend vs Target (line chart)
  - Other Waste Trend (bar chart)
  - Hospital Carbon Footprint Breakdown (interactive donut pie chart showing % contribution of Energy, Water, General Waste, Travel, Food Waste, Other Waste)

### Member 6 - Backend API (Node.js + Express + MongoDB)

- **Authentication API** - Register with bcrypt password hashing, login with JWT token generation, profile retrieval and update, doctor listing for booking.
- **Appointment API** - Full CRUD: create with doctor/patient refs, fetch by role (patient sees theirs, doctor sees theirs), update status (complete/cancel), populated with user details.
- **Sustainability API** - Submit readings that auto-calculate carbon footprint using real emission factors (0.42 kg/kWh for energy, 0.0003 kg/L for water, 0.5 kg/kg for general waste, 0.21 kg/km for travel, 0.5 kg/kg for food waste, 0.3 kg/kg for other waste). Generates a 0-100 score across all 6 categories, letter rating (Excellent/Good/Average/Poor), and personalized improvement suggestions for each category.
- **Admin API** - MongoDB aggregation pipelines for monthly appointment trends, sustainability averages, carbon trends. User management with activate/deactivate toggle.
- **Security** - JWT middleware, role-based authorization, express-validator input sanitization, bcrypt password hashing, parameterized queries.
- **Database Seeder** - Pre-populates 1 admin, 3 doctors, 3 patients, 10 appointments across various statuses, and 6 sustainability entries with realistic data.

---

## Bugs Fixed (Changelog)

| # | Issue | Fix | Date |
|---|-------|-----|------|
| 1 | Login page showed "Failed to fetch" error | AuthContext was calling http://localhost:5000 which doesn't exist in the preview. Added mock authentication that works without a backend. Set `NEXT_PUBLIC_API_URL` env var to switch to real backend. | Session 1 |
| 2 | Page redirects were slow after login | Removed artificial 500ms delays from mock login and register functions. Redirects are now instant. | Session 2 |
| 3 | Notification bell was non-functional (static icon) | Rebuilt Topbar with a full notification dropdown showing role-specific notifications, unread count badge, dismiss buttons, and "Mark all read" action. | Session 2 |
| 4 | User avatar in top-right was not clickable | Added a profile dropdown that shows logged-in user's name, email, role badge, initials avatar, plus links to Dashboard, Account Settings, and Sign Out. | Session 2 |
| 5 | Sustainability tracked only 4 factors (energy, water, waste, travel) | Added Food Waste (kg, 0.5 kgCO2/kg factor) and Other Waste (kg, 0.3 kgCO2/kg factor) as new tracked categories across the entire stack: frontend form (6 inputs), result breakdown (6-category grid + pie chart), patient dashboard, admin dashboard (3 new charts + pie), backend model (2 new fields), calc engine (6-factor scoring), and controller (accepts 6 inputs). | Session 3 |
| 6 | Notification dropdown overflowed off-screen on mobile | Rebuilt Topbar with mobile-first responsive dropdowns: both notification and profile panels now use `fixed inset-x-3 top-16` on mobile with a dark backdrop overlay, body scroll lock, and explicit close buttons. On desktop (sm+) they remain positioned absolutely from the trigger button. Spacing, padding, and touch targets enlarged for mobile. | Session 4 |
| 7 | Chatbot opened as small floating panel on mobile with background still interactive | Chatbot now opens fullscreen on mobile (`inset-0`) with a dark backdrop that blocks all background interaction and locks body scroll. On desktop (sm+) it remains a floating panel at bottom-right. Expand/minimize toggle hidden on mobile. Safe-area-inset-bottom padding added for notched phones. All features (suggestions, typing indicator, send, clear, close) work identically on mobile and desktop. | Session 4 |

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ecocare.com | admin123 |
| Doctor | priya@ecocare.com | doctor123 |
| Patient | ravi@ecocare.com | patient123 |

These work in both the mock frontend auth and the seeded backend database.

---

## Setup Instructions

### Frontend (v0 Preview)

The frontend runs automatically in the v0 preview. No setup needed. Mock auth is enabled by default.

### Backend (Local)

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run seed     # Populate test data
npm run dev      # Start on http://localhost:5000
```

### Connect Frontend to Backend

Set the environment variable to switch from mock auth to real API calls:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## API Endpoints

| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login and get JWT |
| GET | /api/auth/me | Private | Get profile |
| PUT | /api/auth/me | Private | Update profile |
| GET | /api/auth/doctors | Private | List doctors |
| POST | /api/appointments | Patient | Book appointment |
| GET | /api/appointments/my | Patient | My appointments |
| GET | /api/appointments/doctor | Doctor | Doctor's appointments |
| PUT | /api/appointments/:id/status | Auth'd | Cancel or complete |
| POST | /api/sustainability | Patient | Submit and get score |
| GET | /api/sustainability/my | Private | History |
| GET | /api/sustainability/latest | Private | Latest entry |
| GET | /api/admin/analytics | Admin | Charts data |
| GET | /api/admin/users | Admin | All users |
| PUT | /api/admin/users/:id/toggle | Admin | Activate/deactivate |
| GET | /api/admin/appointments | Admin | All appointments |
