const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Welcome email template
const getWelcomeEmailTemplate = (userName, userRole) => {
  return {
    subject: 'Welcome to AdBoard Connect! 🎯',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .role-badge { background: #4CAF50; color: white; padding: 5px 15px; border-radius: 20px; display: inline-block; margin: 10px 0; }
          .features { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .feature-item { margin: 10px 0; padding: 10px; border-left: 4px solid #667eea; }
          .cta-button { background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
          .footer { text-align: center; color: #666; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Welcome to AdBoard Connect!</h1>
            <p>Your Gateway to Billboard Advertising Excellence</p>
          </div>
          
          <div class="content">
            <h2>Hello ${userName}! 👋</h2>
            <p>Welcome to AdBoard Connect - India's premier billboard advertising platform!</p>
            
            <div class="role-badge">
              ${userRole === 'media_buyer' ? '📊 Media Buyer' : userRole === 'media_owner' ? '🏢 Media Owner' : '👤 User'}
            </div>
            
            <div class="features">
              <h3>🚀 What you can do now:</h3>
              
              ${userRole === 'media_buyer' ? `
                <div class="feature-item">
                  <strong>🔍 Browse Billboards:</strong> Explore 25+ premium billboard locations across India
                </div>
                <div class="feature-item">
                  <strong>📋 Compare Options:</strong> Use our comparison tool to find the perfect spots
                </div>
                <div class="feature-item">
                  <strong>💳 Easy Booking:</strong> Secure payments with Razorpay integration
                </div>
                <div class="feature-item">
                  <strong>📊 Track Performance:</strong> Access analytics and campaign insights
                </div>
              ` : userRole === 'media_owner' ? `
                <div class="feature-item">
                  <strong>📝 List Your Billboards:</strong> Add your advertising spaces to our platform
                </div>
                <div class="feature-item">
                  <strong>💰 Manage Bookings:</strong> Track reservations and revenue
                </div>
                <div class="feature-item">
                  <strong>📈 Analytics Dashboard:</strong> Monitor your billboard performance
                </div>
                <div class="feature-item">
                  <strong>🤝 Connect with Buyers:</strong> Reach more advertisers through our network
                </div>
              ` : `
                <div class="feature-item">
                  <strong>🔍 Explore Billboards:</strong> Browse advertising opportunities
                </div>
                <div class="feature-item">
                  <strong>📰 Industry News:</strong> Stay updated with advertising trends
                </div>
                <div class="feature-item">
                  <strong>📞 Get Support:</strong> Contact our team for assistance
                </div>
              `}
            </div>
            
            <div style="text-align: center;">
              <a href="http://localhost:3000" class="cta-button">
                🎯 Start Exploring Now
              </a>
            </div>
            
            <div style="background: #e8f4fd; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h4>💡 Quick Tips:</h4>
              <ul>
                <li>Complete your profile for better recommendations</li>
                <li>Use filters to find billboards in your target areas</li>
                <li>Save favorites using the bookmark feature</li>
                <li>Check out our news section for industry insights</li>
              </ul>
            </div>
          </div>
          
          <div class="footer">
            <p>Need help? Contact us at <strong>support@adboardconnect.com</strong></p>
            <p>© 2024 AdBoard Connect. Connecting Advertisers with Premium Billboard Spaces.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

// Send welcome email
const sendWelcomeEmail = async (userEmail, userName, userRole) => {
  try {
    const transporter = createTransporter();
    const emailTemplate = getWelcomeEmailTemplate(userName, userRole);
    
    const mailOptions = {
      from: `"AdBoard Connect" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: emailTemplate.subject,
      html: emailTemplate.html
    };
    
    const result = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendWelcomeEmail
};
