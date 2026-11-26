// Password reset email — Nodemailer + Gmail
// Env vars: EMAIL_USER (Gmail address), EMAIL_PASS (Gmail app password, 16 harf)
// App password Google Account → Security → 2-Step Verification → App passwords se banta hai.
// Ye normal Gmail password nahi hai, aur ye kabhi code/GitHub me nahi likhna.
const nodemailer = require('nodemailer');

function isConfigured() {
  return Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
}

function getTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

// Reset link email bhejta hai; user ka naam sirf greeting ke liye
async function sendResetEmail(to, name, resetUrl) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"HireNest" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Reset your HireNest password',
    text: `Hi ${name},\n\nYou asked to reset your HireNest password. Click the link below to set a new password. This link works for 15 minutes only.\n\n${resetUrl}\n\nIf you did not ask for this, please ignore this email.\n\n— HireNest`,
    html: `<p>Hi ${name},</p><p>You asked to reset your HireNest password. Click the link below to set a new password. This link works for 15 minutes only.</p><p><a href="${resetUrl}">Reset your password</a></p><p>If you did not ask for this, please ignore this email.</p><p>— HireNest</p>`,
  });
}

module.exports = { isConfigured, sendResetEmail };
