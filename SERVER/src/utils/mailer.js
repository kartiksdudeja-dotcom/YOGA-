import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendPasswordResetEmail = async (email, name, resetUrl) => {
    const mailOptions = {
        from: `"Trikaya Yoga" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Password Reset Request - Trikaya Yoga CRM",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #22c55e;">Trikaya Yoga CRM</h2>
                <h3>Password Reset Request</h3>
                <p>Hi ${name},</p>
                <p>You requested to reset your password. Click the button below to proceed. This link expires in <strong>1 hour</strong>.</p>
                <a href="${resetUrl}" 
                   style="display:inline-block; background:#22c55e; color:#fff; padding:12px 24px; 
                          text-decoration:none; border-radius:6px; margin:16px 0;">
                    Reset Password
                </a>
                <p>If you didn't request this, please ignore this email.</p>
                <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />
                <small style="color:#999;">Trikaya Yoga &mdash; Heal Through Yoga</small>
            </div>
        `,
    };

    await transporter.sendMail(mailOptions);
};

export const sendWelcomeEmail = async (email, name) => {
    const mailOptions = {
        from: `"Trikaya Yoga" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Welcome to Trikaya Yoga CRM",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #22c55e;">Welcome, ${name}! 🙏</h2>
                <p>Your Trikaya Yoga CRM account has been created successfully.</p>
                <p>You can now log in and start managing content.</p>
                <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />
                <small style="color:#999;">Trikaya Yoga &mdash; Heal Through Yoga</small>
            </div>
        `,
    };

    await transporter.sendMail(mailOptions);
};

export default transporter;
