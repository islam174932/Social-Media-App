import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export const sendMail = async (to: string, subject: string, html: string) => {
  await transporter.sendMail({
    from: `"Social App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  })
}

export const otpEmailTemplate = (otp: string, purpose: string) => `
  <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #eee;border-radius:8px;">
    <h2 style="color:#333;">Social App</h2>
    <p>Use the code below to ${purpose}:</p>
    <h1 style="letter-spacing:10px;color:#4f46e5;">${otp}</h1>
    <p style="color:#888;font-size:13px;">Expires in 10 minutes. Do not share this code.</p>
  </div>
`
