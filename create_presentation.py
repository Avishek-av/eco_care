#!/usr/bin/env python3
"""
Generate a PowerPoint presentation for ECO CARE hackathon project
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

# Define color scheme - matching ECO CARE theme
PRIMARY_GREEN = RGBColor(5, 150, 105)  # emerald-600
SECONDARY_TEAL = RGBColor(20, 184, 166)  # teal-500
ACCENT_BLUE = RGBColor(59, 130, 246)  # blue-500
DARK_TEXT = RGBColor(55, 65, 81)  # gray-700
LIGHT_BG = RGBColor(249, 250, 251)  # gray-50
WHITE = RGBColor(255, 255, 255)

def add_title_slide(title, subtitle):
    """Add a title slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = PRIMARY_GREEN
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(1.5))
    title_frame = title_box.text_frame
    title_frame.word_wrap = True
    title_p = title_frame.paragraphs[0]
    title_p.text = title
    title_p.font.size = Pt(60)
    title_p.font.bold = True
    title_p.font.color.rgb = WHITE
    
    # Add subtitle
    subtitle_box = slide.shapes.add_textbox(Inches(0.5), Inches(4.2), Inches(9), Inches(1.5))
    subtitle_frame = subtitle_box.text_frame
    subtitle_frame.word_wrap = True
    subtitle_p = subtitle_frame.paragraphs[0]
    subtitle_p.text = subtitle
    subtitle_p.font.size = Pt(28)
    subtitle_p.font.color.rgb = LIGHT_BG
    
    return slide

def add_content_slide(title, content_points):
    """Add a content slide with bullet points"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    
    # White background
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = WHITE
    
    # Add colored header
    header_shape = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(1.2))
    header_shape.fill.solid()
    header_shape.fill.fore_color.rgb = PRIMARY_GREEN
    header_shape.line.color.rgb = PRIMARY_GREEN
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.2), Inches(9), Inches(0.8))
    title_frame = title_box.text_frame
    title_p = title_frame.paragraphs[0]
    title_p.text = title
    title_p.font.size = Pt(44)
    title_p.font.bold = True
    title_p.font.color.rgb = WHITE
    
    # Add content
    content_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(8.4), Inches(5.5))
    text_frame = content_box.text_frame
    text_frame.word_wrap = True
    
    for i, point in enumerate(content_points):
        if i == 0:
            p = text_frame.paragraphs[0]
        else:
            p = text_frame.add_paragraph()
        
        p.text = point
        p.font.size = Pt(18)
        p.font.color.rgb = DARK_TEXT
        p.space_before = Pt(8)
        p.space_after = Pt(8)
        p.level = 0
    
    return slide

def add_two_column_slide(title, left_title, left_points, right_title, right_points):
    """Add a two-column slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    
    # White background
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = WHITE
    
    # Add colored header
    header_shape = slide.shapes.add_shape(1, Inches(0), Inches(0), Inches(10), Inches(0.9))
    header_shape.fill.solid()
    header_shape.fill.fore_color.rgb = PRIMARY_GREEN
    header_shape.line.color.rgb = PRIMARY_GREEN
    
    # Add title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.15), Inches(9), Inches(0.6))
    title_frame = title_box.text_frame
    title_p = title_frame.paragraphs[0]
    title_p.text = title
    title_p.font.size = Pt(40)
    title_p.font.bold = True
    title_p.font.color.rgb = WHITE
    
    # Left column
    left_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.2), Inches(4.5), Inches(5.8))
    left_frame = left_box.text_frame
    left_frame.word_wrap = True
    
    left_title_p = left_frame.paragraphs[0]
    left_title_p.text = left_title
    left_title_p.font.size = Pt(20)
    left_title_p.font.bold = True
    left_title_p.font.color.rgb = PRIMARY_GREEN
    left_title_p.space_after = Pt(10)
    
    for point in left_points:
        p = left_frame.add_paragraph()
        p.text = point
        p.font.size = Pt(14)
        p.font.color.rgb = DARK_TEXT
        p.space_before = Pt(6)
        p.space_after = Pt(6)
    
    # Right column
    right_box = slide.shapes.add_textbox(Inches(5.2), Inches(1.2), Inches(4.3), Inches(5.8))
    right_frame = right_box.text_frame
    right_frame.word_wrap = True
    
    right_title_p = right_frame.paragraphs[0]
    right_title_p.text = right_title
    right_title_p.font.size = Pt(20)
    right_title_p.font.bold = True
    right_title_p.font.color.rgb = PRIMARY_GREEN
    right_title_p.space_after = Pt(10)
    
    for point in right_points:
        p = right_frame.add_paragraph()
        p.text = point
        p.font.size = Pt(14)
        p.font.color.rgb = DARK_TEXT
        p.space_before = Pt(6)
        p.space_after = Pt(6)
    
    return slide

# Slide 1: Title Slide
add_title_slide(
    "ECO CARE",
    "Sustainable Healthcare Management Platform"
)

# Slide 2: What We Made
add_content_slide(
    "What We Built",
    [
        "✓ Full-stack Role-Based Healthcare Platform (Patient, Doctor, Admin)",
        "✓ Appointment Management System with real-time status tracking",
        "✓ Carbon Footprint Calculator with AI-powered sustainability scoring",
        "✓ Analytics Dashboard with 6+ interactive charts and metrics",
        "✓ Integrated Health Chatbot for patient support",
        "✓ Eco-Friendly Medicine Store with 30+ products",
        "✓ Secure JWT Authentication with bcrypt password hashing"
    ]
)

# Slide 3: Problems Identified
add_content_slide(
    "Problems Identified",
    [
        "🔴 Healthcare systems lack sustainability awareness and tracking",
        "🔴 Patients have no visibility into their environmental impact through healthcare choices",
        "🔴 Doctors spend excessive time on manual appointment & patient record management",
        "🔴 Healthcare organizations cannot monitor their carbon footprint at scale",
        "🔴 No integrated ecosystem connecting healthcare with environmental responsibility",
        "🔴 Limited access to eco-friendly healthcare products and medicines"
    ]
)

# Slide 4: Solutions Found
add_two_column_slide(
    "Solutions Implemented",
    "Smart Features",
    [
        "• 6-Factor Carbon Calculator (Energy, Water, Waste, Travel, Food, Other)",
        "• Auto-Scoring System with A-F ratings",
        "• Personalized Eco-Suggestions",
        "• Real-time Appointment Tracking",
        "• Role-Based Dashboards",
        "• AI Health Chatbot"
    ],
    "Tech Innovations",
    [
        "• MongoDB Aggregation Pipelines for analytics",
        "• JWT + Bcrypt security encryption",
        "• Real emission factors in calculations",
        "• Responsive design (Mobile/Desktop)",
        "• Next.js Server Components",
        "• Express.js RESTful API"
    ]
)

# Slide 5: Tech Stack - Frontend
add_content_slide(
    "Tech Stack - Frontend",
    [
        "💻 Frontend Framework: Next.js 16 (App Router with Turbo)",
        "🎨 Styling: Tailwind CSS + shadcn/ui Components",
        "📊 Charts & Visualization: Recharts (6+ Charts)",
        "🔐 State Management: React Context API + Custom Hooks",
        "📱 Icons: Lucide React (50+ Icons)",
        "🎯 Form Handling: React Hook Form + express-validator",
        "📅 Date Management: date-fns"
    ]
)

# Slide 6: Tech Stack - Backend
add_content_slide(
    "Tech Stack - Backend",
    [
        "🚀 Runtime: Node.js with Express.js 5.2",
        "💾 Database: MongoDB with Mongoose ODM",
        "🔐 Authentication: JWT (jsonwebtoken) + bcryptjs",
        "✅ Validation: express-validator with custom middleware",
        "⚙️ Utilities: Nodemailer, dotenv, CORS, Morgan",
        "📊 Data Processing: Aggregation pipelines for analytics",
        "🧪 Seeding: Pre-populated with 1 Admin, 8 Doctors, 3 Patients, 30 Products"
    ]
)

# Slide 7: AI References & Tools Used
add_content_slide(
    "AI & Tools Used as References",
    [
        "🤖 ChatGPT: Code generation, debugging, documentation, architecture design",
        "📚 GitHub Copilot: Autocomplete, function generation, refactoring suggestions",
        "💡 Perplexity AI: Research on emission factors, healthcare best practices, sustainability standards",
        "🎨 v0 (Vercel): UI component generation and tailwind styling optimization",
        "📖 Anthropic Claude: Complex problem-solving, full-stack architecture, error analysis",
        "🔍 Stack Overflow (Referential): Common patterns and solutions for Node.js/React",
        "📊 Real Emission Data: Based on Greenhouse Gas Protocol standards"
    ]
)

# Slide 8: Key Features
add_two_column_slide(
    "Key Features Delivered",
    "Patient Side",
    [
        "✅ Book appointments with doctors",
        "✅ View appointment history",
        "✅ Submit sustainability metrics",
        "✅ Get carbon footprint score",
        "✅ View eco-suggestions",
        "✅ Access medicine store",
        "✅ Chat with health bot"
    ],
    "Admin/Doctor Side",
    [
        "✅ View all appointments",
        "✅ Manage appointment status",
        "✅ Access analytics dashboard",
        "✅ View carbon trends",
        "✅ Manage user accounts",
        "✅ View sustainability metrics",
        "✅ Generate reports"
    ]
)

# Slide 9: Database Models
add_content_slide(
    "Database Schema (MongoDB)",
    [
        "👤 User: name, email, password (hashed), role, specialization, phone, status",
        "📅 Appointment: patientId, doctorId, date, time, reason, status, notes, timestamps",
        "🌱 Sustainability: userId, energy, water, waste, travel, foodWaste, otherWaste, score, carbonFootprint, rating, suggestions",
        "💊 Product: name, description, price, category, stock, rating, prescriptionRequired",
        "📞 Appointment Status: Scheduled, Completed, Cancelled",
        "⭐ User Roles: Patient, Doctor, Admin"
    ]
)

# Slide 10: API Endpoints
add_content_slide(
    "API Endpoints (20+ Endpoints)",
    [
        "🔐 Auth: POST /register, /login | GET /me | PUT /me | GET /doctors",
        "📅 Appointments: POST / | GET /my, /doctor | PUT /:id/status",
        "🌱 Sustainability: POST / | GET /my, /latest",
        "💊 Products: GET / | POST / (Admin) | PUT /:id | DELETE /:id",
        "👨‍💼 Admin: GET /analytics, /users, /appointments | PUT /users/:id/toggle",
        "All endpoints secured with JWT middleware and role-based authorization"
    ]
)

# Slide 11: Demo Credentials
add_content_slide(
    "Demo Credentials",
    [
        "🔐 Admin Account",
        "  Email: admin@ecocare.com | Password: admin123",
        "",
        "👨‍⚕️ Doctor Account",
        "  Email: priya@ecocare.com | Password: doctor123",
        "",
        "👤 Patient Account",
        "  Email: ravi@ecocare.com | Password: patient123"
    ]
)

# Slide 12: Impact & Metrics
add_content_slide(
    "Impact Metrics",
    [
        "📊 30+ Medicine Products in Store",
        "👥 Support for 3 User Roles with distinct dashboards",
        "📈 6+ Analytics Charts for sustainability tracking",
        "🌍 Track 6 Environmental Factors (Energy, Water, Waste, Travel, Food, Other)",
        "🎯 AI-Powered Score Calculation (0-100 with A-F Ratings)",
        "⚡ Real-time Appointment Management",
        "🔐 Enterprise-Grade Security with JWT + Bcrypt"
    ]
)

# Slide 13: Future Enhancements
add_content_slide(
    "Future Enhancements",
    [
        "🌐 Integration with public healthcare systems and hospital networks",
        "📱 Mobile App (React Native) for iOS and Android",
        "🔗 Blockchain-based appointment verification and carbon credits",
        "🎮 Gamification - reward badges for sustainable healthcare choices",
        "📧 Email notifications for appointments and sustainability milestones",
        "🤖 Advanced ML-based chatbot with NLP capabilities",
        "🌍 Global carbon offset marketplace integration"
    ]
)

# Slide 14: Conclusion
slide = prs.slides.add_slide(prs.slide_layouts[6])
background = slide.background
fill = background.fill
fill.solid()
fill.fore_color.rgb = PRIMARY_GREEN

# Main text
main_box = slide.shapes.add_textbox(Inches(1), Inches(2), Inches(8), Inches(3))
main_frame = main_box.text_frame
main_frame.word_wrap = True
main_p = main_frame.paragraphs[0]
main_p.text = "ECO CARE: Transforming Healthcare\nOne Sustainable Choice at a Time"
main_p.font.size = Pt(48)
main_p.font.bold = True
main_p.font.color.rgb = WHITE
main_p.alignment = PP_ALIGN.CENTER

# Tagline
tagline_box = slide.shapes.add_textbox(Inches(1), Inches(5.2), Inches(8), Inches(1.5))
tagline_frame = tagline_box.text_frame
tagline_frame.word_wrap = True
tagline_p = tagline_frame.paragraphs[0]
tagline_p.text = "Combining healthcare excellence with environmental responsibility"
tagline_p.font.size = Pt(20)
tagline_p.font.color.rgb = LIGHT_BG
tagline_p.alignment = PP_ALIGN.CENTER

# Save presentation
output_path = "ECO_CARE_Hackathon_Presentation.pptx"
prs.save(output_path)
print(f"✅ Presentation created successfully: {output_path}")
print(f"📊 Total slides: {len(prs.slides)}")
