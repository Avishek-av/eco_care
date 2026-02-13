import nodemailer from "nodemailer";

// Create reusable transporter
const createTransporter = () => {
  // Check if email credentials are configured
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  // If credentials are not set or are placeholders, use test mode
  if (
    !emailUser ||
    !emailPass ||
    emailUser === "your-email@gmail.com" ||
    emailPass === "your-app-password-here"
  ) {
    console.log("⚠️  Email credentials not configured. Using CONSOLE MODE.");
    console.log("📧 Verification codes will be printed to the console instead of sending emails.");
    console.log("💡 To use real email, update EMAIL_USER and EMAIL_PASS in .env file.");
    return null; // Return null to indicate console mode
  }

  // Create Gmail transporter
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
};

/**
 * Send verification code email
 * @param {string} email - Recipient email
 * @param {string} code - 6-digit verification code
 */
export const sendVerificationEmail = async (email, code) => {
  const transporter = createTransporter();

  // If no transporter (console mode), just print the code
  if (!transporter) {
    console.log("\n" + "=".repeat(60));
    console.log("📧 VERIFICATION CODE (Console Mode)");
    console.log("=".repeat(60));
    console.log(`Email: ${email}`);
    console.log(`Code:  ${code}`);
    console.log("=".repeat(60) + "\n");
    console.log("💡 Copy the code above and paste it in the verification modal.");
    console.log("💡 To send real emails, configure EMAIL_USER and EMAIL_PASS in .env\n");
    return true; // Simulate success
  }

  const mailOptions = {
    from: `"Eco Care" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Eco Care Verification Code",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #059669 0%, #10b981 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .code-box { background: white; border: 2px dashed #10b981; padding: 20px; text-align: center; margin: 20px 0; border-radius: 8px; }
            .code { font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #059669; }
            .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🌱 Eco Care</h1>
              <p>Sustainable Healthcare Platform</p>
            </div>
            <div class="content">
              <h2>Verification Code</h2>
              <p>Hello!</p>
              <p>You requested to sign in to Eco Care using Google. Please use the verification code below:</p>
              
              <div class="code-box">
                <div class="code">${code}</div>
              </div>
              
              <p><strong>This code will expire in 10 minutes.</strong></p>
              <p>If you didn't request this code, please ignore this email.</p>
              
              <div class="footer">
                <p>© 2026 Eco Care - Sustainable Healthcare</p>
                <p>This is an automated email. Please do not reply.</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Verification email sent to ${email}`);
    return true;
  } catch (error) {
    console.error("❌ Email send error:", error.message);
    throw new Error("Failed to send verification email");
  }
};
