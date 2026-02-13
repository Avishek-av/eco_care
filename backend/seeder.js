/**
 *  Eco Care - Database Seeder
 *  Usage:
 *    node seeder.js          → seeds the database
 *    node seeder.js -d       → destroys all data
 */

import dns from "node:dns";
try { dns.setServers(['8.8.8.8', '8.8.4.4']); } catch (e) { console.warn("DNS Override failed:", e.message); }

import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Appointment from "./models/Appointment.js";
import Sustainability from "./models/Sustainability.js";
import Product from "./models/Product.js";
import MedicineHistory from "./models/MedicineHistory.js";
import DietPreference from "./models/DietPreference.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

// ---------- Seed Data ----------

const users = [
  {
    name: "Avisek Mahato (Admin)",
    email: "banjaraavisek@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Salon Dahal (Admin)",
    email: "salondahal@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Prayush Ranjit (Admin)",
    email: "prayushranjit@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Ishant KC (Admin)",
    email: "ishantkc@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Dr. Avisek Mahato",
    email: "avisek@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000001",
    specialization: "General Physician",
  },
  {
    name: "Dr. Sarah Johnson",
    email: "sarah@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000002",
    specialization: "Cardiologist",
  },
  {
    name: "Dr. Michael Chen",
    email: "michael@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000003",
    specialization: "Pediatrician",
  },
  {
    name: "Dr. Elena Rodriguez",
    email: "elena@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000004",
    specialization: "Dermatologist",
  },
  {
    name: "Dr. James Wilson",
    email: "james@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000005",
    specialization: "Neurologist",
  },
  {
    name: "Dr. Priya Das",
    email: "priya@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000006",
    specialization: "Gynecologist",
  },
  {
    name: "Dr. Robert Taylor",
    email: "robert@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000007",
    specialization: "Orthopedic",
  },
  {
    name: "Dr. Lisa Wang",
    email: "lisa@ecocare.com",
    password: "doctor123",
    role: "doctor",
    phone: "9800000008",
    specialization: "Psychiatrist",
  },
  {
    name: "John Patient",
    email: "patient1@ecocare.com",
    password: "user123",
    role: "patient",
  },
  {
    name: "Jane Patient",
    email: "patient2@ecocare.com",
    password: "user123",
    role: "patient",
  },
];

const products = [
  {
    name: "Eco-Friendly Paracetamol",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    description: "Sustainably packaged effective pain reliever.",
    category: "Medicine",
    price: 50,
    stock: 100,
    rating: 4.5,
    numReviews: 12,
    prescriptionRequired: false,
  },
  {
    name: "Amoxicillin (500mg)",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    description: "Broad-spectrum antibiotic for bacterial infections.",
    category: "Medicine",
    price: 150,
    stock: 40,
    rating: 4.4,
    numReviews: 25,
    prescriptionRequired: true,
  },
  {
    name: "Organic Vitamin C",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Plant-based supplements to boost your immune system.",
    category: "Supplement",
    price: 350,
    stock: 50,
    rating: 4.8,
    numReviews: 8,
    prescriptionRequired: false,
  },
  {
    name: "Solar Digital Thermometer",
    image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80",
    description: "Battery-free, solar-powered accurate thermometer.",
    category: "Equipment",
    price: 1200,
    stock: 15,
    rating: 4.6,
    numReviews: 4,
    prescriptionRequired: false,
  },
  {
    name: "Reusable Bamboo Face Masks",
    image: "https://images.unsplash.com/photo-1586942593568-29361efcd571?w=800&q=80",
    description: "Washable and biodegradable bamboo fiber masks.",
    category: "Personal Care",
    price: 450,
    stock: 100,
    rating: 4.9,
    numReviews: 18,
    prescriptionRequired: false,
  },
  {
    name: "Ibuprofen BP",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Effective anti-inflammatory and pain relief medication.",
    category: "Medicine",
    price: 85,
    stock: 200,
    rating: 4.7,
    numReviews: 45,
    prescriptionRequired: false,
  },
  {
    name: "Cetirizine (10mg)",
    image: "https://images.unsplash.com/photo-1531053270060-6644f7678da4?w=800&q=80",
    description: "Antihistamine for allergy relief from hay fever and hives.",
    category: "Medicine",
    price: 30,
    stock: 150,
    rating: 4.6,
    numReviews: 32,
    prescriptionRequired: false,
  },
  {
    name: "Metformin (500mg)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446f91?w=800&q=80",
    description: "Standard treatment for Type 2 Diabetes management.",
    category: "Medicine",
    price: 120,
    stock: 60,
    rating: 4.5,
    numReviews: 54,
    prescriptionRequired: true,
  },
  {
    name: "Lisinopril (10mg)",
    image: "https://images.unsplash.com/photo-1579154235602-3c2cfa99d1db?w=800&q=80",
    description: "Used to treat high blood pressure and heart failure.",
    category: "Medicine",
    price: 180,
    stock: 30,
    rating: 4.3,
    numReviews: 21,
    prescriptionRequired: true,
  },
  {
    name: "Biodegradable Bandages",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800&q=80",
    description: "Eco-friendly wound protection made from bamboo fiber.",
    category: "Personal Care",
    price: 250,
    stock: 80,
    rating: 4.8,
    numReviews: 15,
    prescriptionRequired: false,
  },
  {
    name: "Omega-3 Fish Oil Eco-Refill",
    image: "https://images.unsplash.com/photo-1559087316-6b273bd244c4?w=800&q=80",
    description: "Heart and brain health support in zero-waste packaging.",
    category: "Supplement",
    price: 800,
    stock: 25,
    rating: 4.9,
    numReviews: 42,
    prescriptionRequired: false,
  },
  {
    name: "Natural Cough Syrup",
    image: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d?w=800&q=80",
    description: "Honey and herbal based relief for dry and wet cough.",
    category: "Medicine",
    price: 210,
    stock: 45,
    rating: 4.4,
    numReviews: 28,
    prescriptionRequired: false,
  },
  {
    name: "Aspirin (500mg)",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    description: "Reduces pain, fever, and inflammation. For aches and pains.",
    category: "Medicine",
    price: 45,
    stock: 0,
    rating: 4.6,
    numReviews: 67,
    prescriptionRequired: false,
  },
  {
    name: "Omeprazole (20mg)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446f91?w=800&q=80",
    description: "Proton pump inhibitor for treating acid reflux and GERD.",
    category: "Medicine",
    price: 95,
    stock: 120,
    rating: 4.5,
    numReviews: 43,
    prescriptionRequired: true,
  },
  {
    name: "Loratadine (10mg)",
    image: "https://images.unsplash.com/photo-1531053270060-6644f7678da4?w=800&q=80",
    description: "Non-drowsy antihistamine for allergies and hay fever.",
    category: "Medicine",
    price: 55,
    stock: 200,
    rating: 4.7,
    numReviews: 89,
    prescriptionRequired: false,
  },
  {
    name: "Atorvastatin (20mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Statin medication for lowering cholesterol and triglycerides.",
    category: "Medicine",
    price: 135,
    stock: 5,
    rating: 4.4,
    numReviews: 34,
    prescriptionRequired: true,
  },
  {
    name: "Multivitamin Eco-Pack",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Complete daily multivitamin in sustainable biodegradable packaging.",
    category: "Supplement",
    price: 299,
    stock: 75,
    rating: 4.8,
    numReviews: 156,
    prescriptionRequired: false,
  },
  {
    name: "Ambroxol (30mg)",
    image: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d?w=800&q=80",
    description: "Mucolytic agent for bronchitis and respiratory tract disorders.",
    category: "Medicine",
    price: 75,
    stock: 85,
    rating: 4.5,
    numReviews: 22,
    prescriptionRequired: true,
  },
  {
    name: "Probiotic Supplement",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Beneficial bacteria for gut health and digestion support.",
    category: "Supplement",
    price: 450,
    stock: 0,
    rating: 4.9,
    numReviews: 198,
    prescriptionRequired: false,
  },
  {
    name: "Sertraline (50mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "SSRI antidepressant for depression, anxiety, and OCD.",
    category: "Medicine",
    price: 220,
    stock: 22,
    rating: 4.3,
    numReviews: 51,
    prescriptionRequired: true,
  },
  {
    name: "Zinc Gluconate Lozenges",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Reduce cold duration with natural zinc lozenges.",
    category: "Supplement",
    price: 180,
    stock: 140,
    rating: 4.6,
    numReviews: 73,
    prescriptionRequired: false,
  },
  {
    name: "Dexamethasone (2mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Corticosteroid for reducing inflammation and immune response.",
    category: "Medicine",
    price: 65,
    stock: 0,
    rating: 4.2,
    numReviews: 18,
    prescriptionRequired: true,
  },
  {
    name: "Vitamin D3 Drops",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Supports bone health and immune function with eco-friendly dropper.",
    category: "Supplement",
    price: 320,
    stock: 95,
    rating: 4.8,
    numReviews: 112,
    prescriptionRequired: false,
  },
  {
    name: "Cephalexin (500mg)",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    description: "First-generation cephalosporin antibiotic for bacterial infections.",
    category: "Medicine",
    price: 165,
    stock: 38,
    rating: 4.5,
    numReviews: 29,
    prescriptionRequired: true,
  },
  {
    name: "Biotin Hair & Nails",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Plant-based biotin supplement for healthy hair, skin, and nails.",
    category: "Supplement",
    price: 280,
    stock: 110,
    rating: 4.7,
    numReviews: 88,
    prescriptionRequired: false,
  },
  {
    name: "Nitrofurantoin (100mg)",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    description: "Antibiotic for urinary tract infections and kidney infections.",
    category: "Medicine",
    price: 130,
    stock: 0,
    rating: 4.4,
    numReviews: 35,
    prescriptionRequired: true,
  },
  {
    name: "Calcium Carbonate (500mg)",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Supports bone health and prevents osteoporosis naturally.",
    category: "Supplement",
    price: 185,
    stock: 160,
    rating: 4.6,
    numReviews: 94,
    prescriptionRequired: false,
  },
  {
    name: "Ciprofloxacin (500mg)",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    description: "Fluoroquinolone antibiotic effective against various bacterial infections.",
    category: "Medicine",
    price: 140,
    stock: 55,
    rating: 4.5,
    numReviews: 42,
    prescriptionRequired: true,
  },
  {
    name: "Ranitidine (150mg)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446f91?w=800&q=80",
    description: "H2 receptor antagonist for heartburn and peptic ulcer disease.",
    category: "Medicine",
    price: 75,
    stock: 90,
    rating: 4.4,
    numReviews: 38,
    prescriptionRequired: true,
  },
  {
    name: "Vitamin B12 Injections",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Energy boost and nerve health support with sustainable packaging.",
    category: "Supplement",
    price: 550,
    stock: 30,
    rating: 4.7,
    numReviews: 67,
    prescriptionRequired: false,
  },
  {
    name: "Metronidazole (400mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Antibiotic for parasitic and bacterial infections including giardia.",
    category: "Medicine",
    price: 95,
    stock: 70,
    rating: 4.3,
    numReviews: 31,
    prescriptionRequired: true,
  },
  {
    name: "Iron Supplement Tablets",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Combat anemia with plant-based iron in eco-friendly packaging.",
    category: "Supplement",
    price: 160,
    stock: 120,
    rating: 4.6,
    numReviews: 56,
    prescriptionRequired: false,
  },
  {
    name: "Fluconazole (150mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Antifungal medication for yeast infections and fungal diseases.",
    category: "Medicine",
    price: 220,
    stock: 35,
    rating: 4.4,
    numReviews: 27,
    prescriptionRequired: true,
  },
  {
    name: "Ginger Root Extract",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Natural anti-inflammatory and digestive support supplement.",
    category: "Supplement",
    price: 210,
    stock: 85,
    rating: 4.8,
    numReviews: 103,
    prescriptionRequired: false,
  },
  {
    name: "Acetaminophen + Codeine (500mg/30mg)",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    description: "Combination pain reliever for moderate to severe pain relief.",
    category: "Medicine",
    price: 180,
    stock: 25,
    rating: 4.5,
    numReviews: 44,
    prescriptionRequired: true,
  },
  {
    name: "Turmeric & Curcumin Capsules",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Powerful antioxidant and anti-inflammatory from natural sources.",
    category: "Supplement",
    price: 320,
    stock: 95,
    rating: 4.9,
    numReviews: 134,
    prescriptionRequired: false,
  },
  {
    name: "Chloroquine (250mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Antimalarial and autoimmune disease treatment medication.",
    category: "Medicine",
    price: 125,
    stock: 40,
    rating: 4.3,
    numReviews: 19,
    prescriptionRequired: true,
  },
  {
    name: "Magnesium Glycinate",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Support muscle relaxation and sleep quality naturally.",
    category: "Supplement",
    price: 250,
    stock: 110,
    rating: 4.7,
    numReviews: 89,
    prescriptionRequired: false,
  },
  {
    name: "Naproxen Sodium (220mg)",
    image: "https://images.unsplash.com/photo-1550572017-ed200f550fb6?w=800&q=80",
    description: "Long-acting NSAID for pain, fever and inflammation relief.",
    category: "Medicine",
    price: 65,
    stock: 140,
    rating: 4.6,
    numReviews: 78,
    prescriptionRequired: false,
  },
  {
    name: "Probiotics Ultra-Strength",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Multi-strain probiotic for enhanced digestive and immune health.",
    category: "Supplement",
    price: 590,
    stock: 50,
    rating: 4.8,
    numReviews: 176,
    prescriptionRequired: false,
  },
  {
    name: "Phenylephrine (10mg)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446f91?w=800&q=80",
    description: "Decongestant for nasal congestion and sinus pressure relief.",
    category: "Medicine",
    price: 55,
    stock: 130,
    rating: 4.4,
    numReviews: 33,
    prescriptionRequired: false,
  },
  {
    name: "Coenzyme Q10",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&q=80",
    description: "Heart health and energy support from natural plant sources.",
    category: "Supplement",
    price: 420,
    stock: 65,
    rating: 4.8,
    numReviews: 98,
    prescriptionRequired: false,
  },
];

const seedDB = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Appointment.deleteMany();
    await Sustainability.deleteMany();
    await Product.deleteMany();
    await MedicineHistory.deleteMany();
    await DietPreference.deleteMany();

    console.log("Old data cleared.");

    // Insert users
    const createdUsers = await User.create(users);
    console.log(`${createdUsers.length} users created (1 Admin, 8 Doctors).`);

    // Get a patient ID for sustainability tracking
    const patientUser = await User.findOne({ role: "patient" });
    const patient2User = await User.findOne({ role: "patient", name: "Jane Patient" });

    // Insert historical sustainability data (last 6 months)
    const sustainabilityEntries = [];
    const months = 6;
    for (let i = months; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);

      // Random but semi-consistent data
      const energyUsage = 200 + Math.random() * 100 - (i * 10); // Decreasing trend
      const waterUsage = 150 + Math.random() * 50;
      const wasteGenerated = 20 + Math.random() * 10 - (i * 2);
      const travelDistance = 50 + Math.random() * 30;
      const foodWaste = 5 + Math.random() * 5;

      sustainabilityEntries.push({
        user: patientUser._id,
        energyUsage,
        waterUsage,
        wasteGenerated,
        travelDistance,
        foodWaste,
        score: Math.min(100, 60 + (i * 5) + (Math.random() * 10)),
        carbonFootprint: {
          energy: energyUsage * 0.5,
          water: waterUsage * 0.2,
          waste: wasteGenerated * 1,
          travel: travelDistance * 0.2,
          total: (energyUsage * 0.5) + (waterUsage * 0.2) + (wasteGenerated * 1) + (travelDistance * 0.2)
        },
        createdAt: date
      });
    }

    await Sustainability.insertMany(sustainabilityEntries);
    console.log(`${sustainabilityEntries.length} sustainability entries created for demo.`);

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created.`);

    // Insert medicine history for patient2 (3 medicines for 10 days each)
    const allProducts = await Product.find({ category: "Medicine" }).limit(3);
    const doctorUser = await User.findOne({ role: "doctor" });
    
    const medicineHistoryEntries = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 5);
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 5);

    // Add 3 medicines for patient2
    allProducts.slice(0, 3).forEach((product, index) => {
      medicineHistoryEntries.push({
        user: patient2User._id,
        medicine: product._id,
        medicineName: product.name,
        dosage: "1 tablet",
        startDate: startDate,
        endDate: endDate,
        frequency: index === 0 ? "Once daily" : index === 1 ? "Twice daily" : "Three times daily",
        prescribed: product.prescriptionRequired,
        doctor: doctorUser._id,
        reason: ["General wellness", "Infection treatment", "Pain relief"][index],
        status: "active"
      });
    });

    await MedicineHistory.insertMany(medicineHistoryEntries);
    console.log(`${medicineHistoryEntries.length} medicine history records created for patient2.`);

    // Insert diet preferences for patient2
    const dietPreference = await DietPreference.create({
      user: patient2User._id,
      selectedFoods: [
        { foodId: "rice", foodName: "Organic Brown Rice (Cooked)", selected: true },
        { foodId: "chicken", foodName: "Organic Free-Range Chicken Breast (Cooked)", selected: true },
        { foodId: "spinach", foodName: "Organic Fresh Spinach (Raw)", selected: true },
        { foodId: "banana", foodName: "Organic Fair-Trade Banana (Medium)", selected: true },
      ],
      mealPlans: {
        breakfast: [
          {
            foodId: "banana",
            foodName: "Organic Fair-Trade Banana (Medium)",
            servingSize: "118g",
            quantity: 1,
            calories: 105,
            protein: 1.3,
            carbs: 27,
            fats: 0.3,
          },
        ],
        lunch: [
          {
            foodId: "rice",
            foodName: "Organic Brown Rice (Cooked)",
            servingSize: "1 cup (158g)",
            quantity: 1,
            calories: 206,
            protein: 4.3,
            carbs: 45,
            fats: 0.3,
          },
          {
            foodId: "chicken",
            foodName: "Organic Free-Range Chicken Breast (Cooked)",
            servingSize: "100g",
            quantity: 1,
            calories: 165,
            protein: 31,
            carbs: 0,
            fats: 3.6,
          },
        ],
        dinner: [
          {
            foodId: "spinach",
            foodName: "Organic Fresh Spinach (Raw)",
            servingSize: "1 cup (30g)",
            quantity: 1,
            calories: 7,
            protein: 0.9,
            carbs: 1.1,
            fats: 0.1,
          },
          {
            foodId: "rice",
            foodName: "Organic Brown Rice (Cooked)",
            servingSize: "1 cup (158g)",
            quantity: 1,
            calories: 206,
            protein: 4.3,
            carbs: 45,
            fats: 0.3,
          },
        ],
      },
      dailyTargets: {
        calories: 2000,
        protein: 50,
        carbs: 300,
        fats: 65,
      },
      status: "active",
    });

    console.log("Diet preference created for patient2.");

    console.log("\n--- Seed Complete ---");
    console.log("Login credentials:");
    console.log("  Admin:    admin@ecocare.com    / admin123");
    console.log("  Doctor:   avisek@ecocare.com   / doctor123");
    console.log("  Patient:  patient1@ecocare.com  / user123");
    console.log("  Patient2: patient2@ecocare.com  / user123 (has medicine history & diet plan)");

    process.exit();
  } catch (error) {
    console.error("Seed Error:", error);
    process.exit(1);
  }
};

const destroyDB = async () => {
  try {
    await User.deleteMany();
    await Appointment.deleteMany();
    await Sustainability.deleteMany();
    await MedicineHistory.deleteMany();
    await DietPreference.deleteMany();
    console.log("All data destroyed.");
    process.exit();
  } catch (error) {
    console.error("Destroy Error:", error);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyDB();
} else {
  seedDB();
}
