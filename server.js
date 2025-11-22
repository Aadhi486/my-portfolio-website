import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
// eslint-disable-next-line no-undef
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure nodemailer transporter (replace with your email service details)
// For Gmail, you need to:
// 1. Enable 2-factor authentication on your Google account
// 2. Generate an App Password: https://support.google.com/accounts/answer/185833
// 3. Use your Gmail address and the App Password below
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'rockvijay4422@gmail.com', // Your Gmail address
    pass: 'your-app-password' // Replace with your Gmail App Password (not regular password)
  }
});

// Routes
app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  console.log('New contact message:');
  console.log(`From: ${name} (${email})`);
  console.log(`Message: ${message}`);
  console.log('---');

  try {
    // Send email to your address
    await transporter.sendMail({
      from: 'your-gmail@gmail.com', // Use the same as auth user
      to: 'rockvijay4422@gmail.com', // your email to receive messages
      subject: `New Contact Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });
    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ message: 'Failed to send message. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
