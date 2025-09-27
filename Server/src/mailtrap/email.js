import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,       // e.g., smtp.gmail.com
  port: process.env.SMTP_PORT,       // usually 587
  secure: false,                     // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,     // your email
    pass: process.env.SMTP_PASS,     // your email password / app password
  },
});

const sender = `"Auth App" <${process.env.SMTP_USER}>`;

export const sendVerificationEmail = async (email, verificationToken) => {
  const verificationLink = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
  await transporter.sendMail({
    from: sender,
    to: email,
    subject: "Verify your email",
    html: `<p>Enter this code to verify your email: <b>${verificationToken}</b></p>
           <p>Or click <a href="${verificationLink}">here</a></p>`,
  });
};

export const sendWelcomeEmail = async (email, name) => {
  await transporter.sendMail({
    from: sender,
    to: email,
    subject: "Welcome!",
    html: `<h2>Welcome ${name}!</h2><p>Thanks for signing up.</p>`,
  });
};

export const sendResetPasswordEmail = async (email, resetURL) => {
  await transporter.sendMail({
    from: sender,
    to: email,
    subject: "Reset your password",
    html: `<p>Click <a href="${resetURL}">here</a> to reset your password.</p>`,
  });
};

export const sendResetSuccessEmail = async (email) => {
  await transporter.sendMail({
    from: sender,
    to: email,
    subject: "Password Reset Successful",
    html: `<p>Your password has been successfully reset.</p>`,
  });
};
