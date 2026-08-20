require("dotenv").config();

const nodemailer = require("nodemailer");

async function sendEmail() {
  try {
    const {
      EMAIL_USER,
      EMAIL_APP_PASSWORD,
      EMAIL_TO
    } = process.env;

    if (!EMAIL_USER || !EMAIL_APP_PASSWORD || !EMAIL_TO) {
      throw new Error(
        "Thiếu EMAIL_USER, EMAIL_APP_PASSWORD hoặc EMAIL_TO trong file .env"
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_APP_PASSWORD
      }
    });

    const mailOptions = {
      from: EMAIL_USER,
      to: EMAIL_TO,
      subject: "Bài tập gửi email bằng Nodemailer",
      text: "Xin chào! Đây là email được gửi từ chương trình Node.js.",
      html: `
        <h1>Xin chào!</h1>
        <p>Đây là email được gửi từ chương trình <strong>Node.js</strong>.</p>
      `
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Gửi email thành công!");
    console.log("Message ID:", info.messageId);
    console.log("Người nhận:", EMAIL_TO);
  } catch (error) {
    console.error("Gửi email thất bại:");
    console.error(error.message);
  }
}

sendEmail();