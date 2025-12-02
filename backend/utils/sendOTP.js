const nodemailer = require("nodemailer");

const sendOTPToEmail = async (email, otp) => {
  try {
    console.log("Sending OTP to:", email);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your OTP Code",
      html: `
        <h2>Your OTP</h2>
        <h1>${otp}</h1>
        <p>Valid for 10 minutes.</p>
      `,
    });

    console.log("OTP Email Sent ✔:", email, otp);
  } catch (err) {
    console.error("OTP Email Send FAILED ❌:", err.message);
  }
};

module.exports = sendOTPToEmail;
