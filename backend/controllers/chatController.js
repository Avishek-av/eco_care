import asyncHandler from "express-async-handler";

// -- Medical Knowledge Base ------------------------------------------------
const MEDICAL_KB = [
    {
        keywords: ["headache", "head pain", "migraine"],
        response:
            "For headaches, try resting in a quiet dark room, staying hydrated, and applying a cold compress. OTC pain relievers like acetaminophen or ibuprofen can help. If headaches are frequent (more than 15 days/month) or severe, consult a doctor as it may indicate a migraine disorder.",
    },
    {
        keywords: ["fever", "temperature", "hot", "chills"],
        response:
            "For fever: stay hydrated, rest, and use acetaminophen or ibuprofen. A fever above 103F (39.4C) in adults or lasting more than 3 days warrants medical attention. For children under 3 months with any fever, seek emergency care.",
    },
    {
        keywords: ["cold", "cough", "flu", "sneeze", "runny nose", "congestion"],
        response:
            "For cold/flu: rest is essential. Stay hydrated with warm fluids. Use saline nasal spray for congestion and honey with warm water for cough (not for children under 1). If symptoms last 10+ days or you develop a high fever, see a doctor.",
    },
    {
        keywords: ["stomach", "nausea", "vomit", "diarrhea", "digestive", "gastric", "acidity"],
        response:
            "For digestive issues: follow the BRAT diet (bananas, rice, applesauce, toast). Stay hydrated with oral rehydration solution. Avoid spicy/fatty/dairy temporarily. If symptoms persist 48+ hours, blood in stool, or severe pain, seek care.",
    },
    {
        keywords: ["anxiety", "stress", "mental health", "depression", "panic", "worried"],
        response:
            "Mental health matters. Practice deep breathing (4-7-8 technique), exercise regularly, sleep 7-9 hours, and try mindfulness meditation. Consider speaking with a mental health professional. Crisis helplines are available 24/7.",
    },
    {
        keywords: ["diabetes", "blood sugar", "insulin", "glucose"],
        response:
            "Diabetes management: monitor blood glucose regularly, follow a low-glycemic diet, exercise 150+ min/week, take medications as prescribed. Keep HbA1c below 7%. Watch for hypo/hyperglycemia symptoms.",
    },
    {
        keywords: ["blood pressure", "hypertension", "bp", "heart"],
        response:
            "For BP management: reduce sodium (<2,300mg/day), maintain healthy weight, exercise 30 min/day, limit alcohol, manage stress, take medications consistently. Normal: <120/80. Emergency if >180/120.",
    },
    {
        keywords: ["sleep", "insomnia", "can't sleep", "tired", "fatigue"],
        response:
            "For better sleep: consistent schedule, no screens 1hr before bed, cool/dark room, limit caffeine after 2 PM. If you need 30+ min to fall asleep regularly or feel unrefreshed, consult a doctor.",
    },
    {
        keywords: ["allergy", "allergic", "rash", "itch", "hives", "skin"],
        response:
            "For allergies: identify and avoid triggers, use antihistamines (cetirizine/loratadine), apply calamine for rashes. For severe reactions (breathing difficulty, facial swelling), use epinephrine and call emergency services.",
    },
    {
        keywords: ["back pain", "spine", "muscle pain", "joint", "arthritis"],
        response:
            "For back/joint pain: ice first 48hrs then heat, good posture, gentle stretching, OTC pain relievers. Take walking breaks every 30 min. If pain radiates down legs or includes numbness, see a doctor.",
    },
    {
        keywords: ["diet", "nutrition", "weight", "obesity", "food", "eating"],
        response:
            "Balanced diet: 5+ fruit/veg servings, whole grains, lean proteins, healthy fats, limited processed food. For weight management, moderate caloric deficit (300-500 cal/day) + exercise. Consult a dietitian for personalized plans.",
    },
    {
        keywords: ["exercise", "fitness", "workout", "physical activity"],
        response:
            "WHO recommends 150 min moderate or 75 min vigorous activity/week, plus muscle-strengthening 2+ days. Start gradually, choose enjoyable activities. Warm up/cool down, stay hydrated, listen to your body.",
    },
    {
        keywords: ["pregnancy", "pregnant", "prenatal", "baby", "maternity"],
        response:
            "Prenatal essentials: folic acid (400mcg/day), attend check-ups, balanced diet (iron + calcium), moderate activity, no alcohol/tobacco. Report severe headaches, vision changes, or bleeding to OB-GYN immediately.",
    },
    {
        keywords: ["medicine", "drug", "prescription", "medication", "dosage"],
        response:
            "Take medications as prescribed. Don't skip or stop without consulting your doctor. Store in cool dry place, check expiration dates. Report side effects. Visit our Eco Care Medicine Store for affordable options.",
    },
    {
        keywords: ["appointment", "book", "doctor visit", "check-up", "consultation"],
        response:
            "Book appointments from your Patient Dashboard's 'Book an Appointment' section. Select a doctor, date, and time. For urgent matters, use the 'Nearby Hospitals' map to find emergency facilities.",
    },
    {
        keywords: ["sustainability", "eco", "green", "carbon", "environment"],
        response:
            "Track your impact using our Sustainability Tracker! It calculates carbon footprint across 6 categories: energy, water, general waste, travel, food waste, other waste. Tips: use telehealth when possible, public transport, reduce single-use supplies.",
    },
    {
        keywords: ["emergency", "urgent", "ambulance", "911", "help"],
        response:
            "For emergencies, call 911 (USA), 112 (EU), or 102 (India). While waiting: stay calm, don't move injured people, apply pressure to wounds, begin CPR if needed. Use our Nearby Hospitals map for the closest facility.",
    },
    {
        keywords: ["covid", "corona", "vaccine", "vaccination", "booster"],
        response:
            "Stay up to date with COVID vaccinations. If positive: isolate 5 days, monitor symptoms, stay hydrated. Seek care for breathing difficulty, persistent chest pain, or confusion. Mask in crowds during surges.",
    },
    {
        keywords: ["eye", "vision", "glasses", "sight"],
        response:
            "Eye health: follow the 20-20-20 rule, ensure good lighting, wear UV sunglasses outdoors, get eye exams every 1-2 years. Sudden vision changes, flashes, or eye pain need immediate care.",
    },
    {
        keywords: ["dental", "teeth", "toothache", "gum"],
        response:
            "Dental health: brush 2x daily with fluoride toothpaste, floss daily, limit sugar, visit dentist every 6 months. For toothache: saltwater rinse, OTC pain relief, cold compress. Severe pain/swelling needs urgent care.",
    },
    {
        keywords: ["store", "buy", "purchase", "order", "pharmacy"],
        response:
            "You can purchase medicines from our Eco Care Medicine Store! Click 'Medicine Store' in the sidebar to browse our full catalog with eco-friendly options, discounts, and quick checkout. All prescriptions can be filled there.",
    },
    {
        keywords: ["hello", "hi", "hey", "good morning", "good evening", "help"],
        response:
            "Hello! I'm the Eco Care Health Assistant. I can help with health questions, symptoms, appointments, sustainability tips, medicine info, and finding nearby hospitals. What can I help you with?",
    },
    {
        keywords: ["thank", "thanks", "bye", "goodbye"],
        response:
            "You're welcome! Stay hydrated, sleep well, and keep up with check-ups. Have a great day!",
    },
];

const DOCTOR_KB = [
    {
        keywords: ["protocol", "treatment", "guideline", "clinical"],
        response:
            "Access clinical guidelines through Admin Analytics. Use evidence-based approaches with regular outcome reviews. Our platform tracks patient sustainability alongside health outcomes for comprehensive care planning.",
    },
    {
        keywords: ["patient", "schedule", "appointments", "manage"],
        response:
            "Manage appointments from your Doctor Dashboard. Today's appointments are at the top with complete/cancel options. Previous appointments listed below. Use sidebar to navigate between sections.",
    },
    {
        keywords: ["prescribe", "prescription", "medicine", "drug interaction"],
        response:
            "Patients can purchase prescribed medications from our Eco Care Medicine Store. Always verify drug interactions, allergies, and contraindications. The store has eco-friendly alternatives when available.",
    },
];

// @desc    Process chat message
// @route   POST /api/chat
// @access  Public
const processChat = asyncHandler(async (req, res) => {
    const { message, role } = req.body;

    if (!message) {
        res.status(400);
        throw new Error("Message required");
    }

    const lower = message.toLowerCase();
    let response = "I appreciate your question. I can help with symptoms, medications, nutrition, exercise, mental health, appointments, and more. Could you try rephrasing or ask about a specific health topic like headaches, fever, diet, sleep, or diabetes?";

    if (role === "doctor") {
        for (const entry of DOCTOR_KB) {
            if (entry.keywords.some((kw) => lower.includes(kw))) {
                response = entry.response;
                break;
            }
        }
    }

    // Also check general medical KB for everyone (including doctors)
    for (const entry of MEDICAL_KB) {
        if (entry.keywords.some((kw) => lower.includes(kw))) {
            response = entry.response;
            break;
        }
    }

    // Simulate AI delay slightly
    await new Promise(resolve => setTimeout(resolve, 500));

    res.json({ response });
});

export { processChat };
