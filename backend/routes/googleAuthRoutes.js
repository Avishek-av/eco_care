import express from "express";
import { requestGoogleVerification, verifyGoogleCode } from "../controllers/googleAuthController.js";

const router = express.Router();

// Request verification code
router.post("/request", requestGoogleVerification);

// Verify code and login
router.post("/verify", verifyGoogleCode);

export default router;
