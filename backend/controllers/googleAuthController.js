import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { sendVerificationEmail } from "../utils/emailService.js";

// In-memory store for verification codes (expires in 10 minutes)
// In production, use Redis or database
const verificationCodes = new Map();

/**
 * Generate random 6-digit code
 */
const generateCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * @desc    Request Google sign-in verification code
 * @route   POST /api/auth/google/request
 * @access  Public
 */
export const requestGoogleVerification = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        res.status(400);
        throw new Error("Email is required");
    }

    // Validate Gmail address
    if (!email.toLowerCase().endsWith("@gmail.com")) {
        res.status(400);
        throw new Error("Only Gmail addresses are supported for Google Sign-In");
    }

    // Generate 6-digit code
    const code = generateCode();

    // Store code with expiration (10 minutes)
    verificationCodes.set(email.toLowerCase(), {
        code,
        expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
        attempts: 0,
    });

    // Send email
    try {
        await sendVerificationEmail(email, code);

        res.json({
            success: true,
            message: "Verification code sent to your email",
        });
    } catch (error) {
        // Remove code if email fails
        verificationCodes.delete(email.toLowerCase());
        res.status(500);
        throw new Error("Failed to send verification email. Please try again.");
    }
});

/**
 * @desc    Verify code and sign in with Google
 * @route   POST /api/auth/google/verify
 * @access  Public
 */
export const verifyGoogleCode = asyncHandler(async (req, res) => {
    const { email, code } = req.body;

    if (!email || !code) {
        res.status(400);
        throw new Error("Email and verification code are required");
    }

    const emailLower = email.toLowerCase();
    const storedData = verificationCodes.get(emailLower);

    // Check if code exists
    if (!storedData) {
        res.status(400);
        throw new Error("No verification code found. Please request a new code.");
    }

    // Check if expired
    if (Date.now() > storedData.expiresAt) {
        verificationCodes.delete(emailLower);
        res.status(400);
        throw new Error("Verification code expired. Please request a new code.");
    }

    // Check attempts (max 3)
    if (storedData.attempts >= 3) {
        verificationCodes.delete(emailLower);
        res.status(400);
        throw new Error("Too many failed attempts. Please request a new code.");
    }

    // Verify code
    if (storedData.code !== code.trim()) {
        storedData.attempts += 1;
        res.status(400);
        throw new Error(`Invalid verification code. ${3 - storedData.attempts} attempts remaining.`);
    }

    // Code is valid - remove it
    verificationCodes.delete(emailLower);

    // Find or create user
    let user = await User.findOne({ email: emailLower });

    if (!user) {
        // Extract name from email (before @)
        const name = email.split("@")[0].replace(/[._]/g, " ");

        // Create new user with default patient role
        user = await User.create({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: emailLower,
            password: Math.random().toString(36).slice(-12), // Random password (won't be used)
            role: "patient",
            isActive: true,
        });
    }

    // Check if user is active
    if (!user.isActive) {
        res.status(401);
        throw new Error("Account has been deactivated. Contact admin.");
    }

    // Return user data with token
    res.json({
        success: true,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            phone: user.phone,
            specialization: user.specialization,
            token: generateToken(user._id),
        },
    });
});

/**
 * Clean up expired codes every 5 minutes
 */
setInterval(() => {
    const now = Date.now();
    for (const [email, data] of verificationCodes.entries()) {
        if (now > data.expiresAt) {
            verificationCodes.delete(email);
        }
    }
}, 5 * 60 * 1000);
