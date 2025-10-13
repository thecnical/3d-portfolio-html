// Copy this file to config.js and update with your actual values
module.exports = {
  // Email Configuration for Contact Form
  email: {
    service: 'gmail', // or your preferred email service
    user: 'your-email@gmail.com',
    pass: 'your-app-password', // Use App Password for Gmail
    recipient: 'your-email@gmail.com'
  },
  
  // Server Configuration
  server: {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development'
  }
};
