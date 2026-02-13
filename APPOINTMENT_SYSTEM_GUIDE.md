# Appointment Booking System - Feature Implementation Guide

## What Was Implemented

✅ **Bidirectional Appointment Synchronization**: When a patient books an appointment with a doctor, the appointment automatically appears in both:
1. **Patient's Dashboard** - "Your Appointments" tab shows all their booked appointments
2. **Doctor's Dashboard** - "Recent Appointments" tab shows all appointments with them

✅ **Rich Appointment Details**: Each appointment card now displays enhanced information:

**From Patient's Perspective (Patient Dashboard):**
- Doctor's full name
- Doctor's specialization/specialty
- Appointment date and time
- Appointment reason/type
- Status badge (Upcoming, Completed, Cancelled)
- Cancel button

**From Doctor's Perspective (Doctor Dashboard):**
- Patient's full name
- Patient's email address
- Patient's phone number
- Appointment date and time
- Appointment reason/type
- Status badge
- Complete/Cancel buttons

---

## System Flow

### Step 1: Patient Books Appointment

```
Patient Dashboard → Appointment Booking Form
  ├── Select Doctor (dropdown)
  ├── Select Date
  ├── Select Time
  └── Click "Book Now"
```

### Step 2: Appointment Created in Database

```
POST /api/appointments
  ├── Backend validates input
  ├── Checks for time slot conflicts
  ├── Creates Appointment document with:
  │   ├── patient: patient._id
  │   ├── doctor: doctor._id
  │   ├── date: booking date
  │   ├── time: booking time
  │   ├── reason: "General Consultation"
  │   └── status: "upcoming"
  ├── Creates Notification for doctor
  └── Returns populated appointment with all details
```

### Step 3: Instant Synchronization

```
Patient Client Side:
  └── Calls fetchData() → GET /api/appointments/my
      └── Displays all patient's appointments in "Your Appointments" tab

Doctor Client Side:
  ├── Receives notification automatically
  └── Calls fetchData() → GET /api/appointments/doctor
      └── Displays all doctor's appointments in "Recent Appointments" tab
```

### Step 4: Doctor Actions

```
Doctor can:
  ├── ✅ Mark appointment as "Completed" 
  ├── ❌ Cancel appointment
  └── 👁️ View patient contact details (email, phone)
```

---

## API Endpoints Used

### For Patients:
```
GET /api/appointments/my
  ├── Returns: Array of patient's appointments
  └── Populated with: doctor.name, doctor.specialization

Response Format:
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "patient": "60a1b2c3d4e5f6g7h8i9j0k1",
      "doctor": {
        "_id": "61a1b2c3d4e5f6g7h8i9j0k1",
        "name": "Dr. Sarah Johnson",
        "specialization": "Cardiologist"
      },
      "date": "2026-02-20T00:00:00.000Z",
      "time": "10:00 AM",
      "reason": "General Consultation",
      "status": "upcoming",
      "createdAt": "2026-02-13T10:30:00.000Z"
    }
  ]
}
```

### For Doctors:
```
GET /api/appointments/doctor
  ├── Returns: Array of doctor's appointments
  └── Populated with: patient.name, patient.email, patient.phone

Response Format:
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "patient": {
        "_id": "60a1b2c3d4e5f6g7h8i9j0k1",
        "name": "Ravi Kumar",
        "email": "ravi@ecocare.com",
        "phone": "9800000010"
      },
      "doctor": "61a1b2c3d4e5f6g7h8i9j0k1",
      "date": "2026-02-20T00:00:00.000Z",
      "time": "10:00 AM",
      "reason": "General Consultation",
      "status": "upcoming",
      "createdAt": "2026-02-13T10:25:00.000Z"
    }
  ]
}
```

### Post/Update:
```
POST /api/appointments (Create new appointment)
PUT /api/appointments/:id/status (Update status - complete/cancel)
```

---

## Component Architecture

### AppointmentCard Component
**Location:** `/components/dashboard/AppointmentCard.tsx`

**Props Interface:**
```typescript
interface Appointment {
  id: string
  doctor?: string              // For patient view
  doctorSpecialty?: string     // For patient view
  patient?: string             // For doctor view
  patientEmail?: string        // For doctor view
  patientPhone?: string        // For doctor view
  date: string
  time: string
  status: "upcoming" | "completed" | "cancelled" | "pending"
  type?: string                // Reason for appointment
}

interface AppointmentCardProps {
  appointment: Appointment
  role: "patient" | "doctor"   // Determines display format
  onCancel?: (id: string) => void
  onComplete?: (id: string) => void
}
```

**Conditional Rendering:**
- **Role = "patient"**: Shows doctor name, specialty, and type
- **Role = "doctor"**: Shows patient name, email, phone, and type

---

## Testing the Feature

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ecocare.com | admin123 |
| Doctor | priya@ecocare.com | doctor123 |
| Patient | ravi@ecocare.com | patient123 |

### Test Case 1: Patient Books Appointment

**Steps:**
1. Log in as Patient (ravi@ecocare.com / patient123)
2. Go to Patient Dashboard
3. In "Appointment Booking" section:
   - Select a doctor (e.g., "Dr. Priya Das")
   - Select a future date
   - Select a time
   - Click "Book Now"
4. Verify toast message: "Appointment booked successfully!"
5. Check "Your Appointments" tab
6. **Expected Result:** The new appointment appears in the list with:
   - Doctor name and specialty
   - Booked date and time
   - Reason/type shown
   - Status: "upcoming" (blue badge)
   - Cancel button available

### Test Case 2: Doctor Views Appointment

**Steps:**
1. In a new browser/incognito window, log in as Doctor (priya@ecocare.com / doctor123)
2. Go to Doctor Dashboard
3. Check "Recent Appointments" section
4. Look for the patient's appointment you just booked
5. **Expected Result:** The appointment appears with:
   - Patient name (Ravi Kumar)
   - Patient email (ravi@ecocare.com)
   - Patient phone (9800000010)
   - Appointment date and time matching what was booked
   - Reason/type
   - Status: "upcoming" (blue badge)
   - Two action buttons: ✅ (Complete) and ❌ (Cancel)

### Test Case 3: Doctor Completes Appointment

**Steps:**
1. Stay on Doctor Dashboard
2. Find the patient's appointment
3. Click the ✅ (Complete) button
4. Verify toast message: "Appointment completed"
5. Check the status badge changes to "Completed" (emerald/green)
6. Switch back to Patient Dashboard
7. **Expected Result:** In patient's "Your Appointments", the same appointment now shows:
   - Status: "Completed" (green badge)
   - Action buttons are hidden

### Test Case 4: Cancel Appointment

**Steps:**
1. Log in as Patient
2. Click the ❌ (Cancel) button on any "upcoming" appointment
3. Verify toast message: "Appointment cancelled"
4. Check status changes to "Cancelled" (red badge)
5. Switch to Doctor Dashboard
6. **Expected Result:** Doctor sees the same appointment with:
   - Status: "Cancelled" (red badge)
   - Action buttons hidden

### Test Case 5: Multiple Appointments

**Steps:**
1. As Patient, book 2-3 different appointments with different doctors
2. As Doctor, verify all appointments appear in recent appointments list
3. **Expected Result:** 
   - Each appointment shows unique patient/doctor details
   - All can be acted upon independently
   - Status updates affect both views

---

## Database Schema & Indexes

### Appointment Model

```javascript
{
  patient: ObjectId (ref: User),      // ✅ Required
  doctor: ObjectId (ref: User),       // ✅ Required
  date: Date,                         // ✅ Required
  time: String,                       // ✅ Required (e.g., "10:00 AM")
  reason: String,                     // ✅ Required
  status: String,                     // 🔹 upcoming, completed, cancelled
  notes: String,                      // Optional doctor notes
  prescription: String,               // Optional prescription
  createdAt: Date,                    // Auto timestamp
  updatedAt: Date                     // Auto timestamp
}
```

### Indexes for Performance

```javascript
appointmentSchema.index({ patient: 1, date: -1 });
appointmentSchema.index({ doctor: 1, date: -1 });
appointmentSchema.index({ status: 1 });
```

These indexes ensure:
- Fast queries for patient's appointments
- Fast queries for doctor's appointments
- Fast filtering by status

---

## Key Features & Behaviors

### ✅ Automatic Population

When appointments are fetched:

**Patient Fetch (`/appointments/my`):**
```javascript
Appointment.find({ patient: userId })
  .populate("doctor", "name specialization")
  .sort({ date: -1 })
```

**Doctor Fetch (`/appointments/doctor`):**
```javascript
Appointment.find({ doctor: userId })
  .populate("patient", "name email phone")
  .sort({ date: -1, time: 1 })
```

### ✅ Time Slot Conflict Detection

Before creating an appointment, the system checks:
```javascript
const conflict = await Appointment.findOne({
  doctor,
  date,
  time,
  status: "upcoming"
});
```

If a slot is taken, returns: `"This time slot is already booked. Please choose another."`

### ✅ Notification System

When patient books, doctor automatically gets notified:
```javascript
await Notification.create({
  recipient: doctor._id,
  sender: patient._id,
  type: "appointment_booked",
  message: `New appointment booked by ${patientName} for ${date} at ${time}`,
  metadata: { appointmentId: appointment._id }
});
```

### ✅ Status Management

Valid status transitions:
```
upcoming → completed (doctor only)
upcoming → cancelled (patient or doctor)
completed → ❌ (cannot change)
cancelled → ❌ (cannot change)
```

### ✅ Date Formatting

Dates are formatted consistently:
```javascript
// On client side
new Date(apt.date).toLocaleDateString()
// Output: "2/20/2026"

// With time already stored as string
apt.time // "10:00 AM"
```

---

## Troubleshooting

### Issue: Appointments not showing on Doctor's page

**Solution:**
1. Verify backend is running: `cd backend && npm run dev`
2. Check network tab for `/api/appointments/doctor` response
3. Ensure doctor is logged in with correct token
4. Check appointment status is "upcoming" (not filtered out)

### Issue: Patient details not showing on Doctor's card

**Solution:**
1. Verify appointment has been fetched with population:
   ```javascript
   .populate("patient", "name email phone")
   ```
2. Check in MongoDB that patient document exists
3. Verify patient ObjectId is correctly stored in appointment

### Issue: Time slot conflict not preventing booking

**Solution:**
1. Check backend logs for conflict detection query
2. Verify exact date and time match (including timezone handling)
3. Check that only "upcoming" appointments are checked (not "completed"/"cancelled")

### Issue: Toast message not showing

**Solution:**
1. Verify Sonner toast is imported: `import { toast } from "sonner"`
2. Check browser console for errors
3. Verify response handling in try/catch

---

## Files Modified

1. **`/app/patient/page.tsx`**
   - Fixed appointments endpoint: `/appointments` → `/appointments/my`
   - Added `doctorSpecialty` to appointment card

2. **`/app/doctor/page.tsx`**
   - Added `patientEmail` and `patientPhone` to appointment card

3. **`/components/dashboard/AppointmentCard.tsx`**
   - Enhanced interface to support patient/doctor contact details
   - Added email and phone icons for doctor view
   - Added doctor specialty display for patient view
   - Improved responsive layout

4. **Backend** (Already Correct)
   - `/controllers/appointmentController.js` - Properly populates doctor/patient details
   - `/routes/appointmentRoutes.js` - Correct endpoint routing
   - `/models/Appointment.js` - Proper schema with indexes

---

## Next Enhancements

1. **Appointment Reminders**: Email/SMS reminders 24 hours before appointment
2. **Rescheduling**: Allow patients to reschedule appointments
3. **Rating System**: Patients rate doctors after appointment completion
4. **Calendar View**: Visual calendar interface for appointments
5. **Availability Management**: Doctors set their availability
6. **Integration with Sustainability**: Track environmental impact of appointments (travel, etc.)

