// Email Utility - Handles sending emails
const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  // Check if email is configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️ Email not configured. Using console logging only.');
    return null;
  }
  
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send contact form notification
const sendContactNotification = async (contactData) => {
  const { name, email, subject, message } = contactData;
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('📧 Email would be sent to admin:');
    console.log(`   From: ${name} (${email})`);
    console.log(`   Subject: ${subject || 'Contact Form'}`);
    console.log(`   Message: ${message}`);
    return { success: false, message: 'Email not configured' };
  }
  
  try {
    const transporter = createTransporter();
    await transporter.verify();
    
    // Email to admin
    await transporter.sendMail({
      from: `"Fashion Store" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
      subject: `🛍️ New Contact: ${subject || `Message from ${name}`}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `
    });
    
    // Auto-reply to user
    await transporter.sendMail({
      from: `"Fashion Store" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Thank you for contacting Fashion Store!',
      html: `
        <h2>Thank You for Contacting Us!</h2>
        <p>Dear ${name},</p>
        <p>We have received your message and will get back to you within 24-48 hours.</p>
        <p><strong>Your message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <br>
        <p>Best regards,<br><strong>Fashion Store Team</strong></p>
      `
    });
    
    console.log(`✅ Emails sent for contact from ${email}`);
    return { success: true };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: error.message };
  }
};

// Send welcome email for newsletter subscription
const sendWelcomeEmail = async (email) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return { success: false };
  }
  
  try {
    const transporter = createTransporter();
    
    await transporter.sendMail({
      from: `"Fashion Store" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Welcome to Fashion Store Newsletter! 🛍️',
      html: `
        <h2>Welcome to Fashion Store!</h2>
        <p>Thank you for subscribing to our newsletter!</p>
        <p>You'll now receive:</p>
        <ul>
          <li>✨ Exclusive discounts</li>
          <li>👗 New arrivals alerts</li>
          <li>🎉 Special promotions</li>
          <li>💎 Early access to sales</li>
        </ul>
        <p>Stay tuned for amazing offers!</p>
        <br>
        <p>Best regards,<br><strong>Fashion Store Team</strong></p>
      `
    });
    
    console.log(`✅ Welcome email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('Welcome email error:', error);
    return { success: false };
  }
};

module.exports = { sendContactNotification, sendWelcomeEmail };