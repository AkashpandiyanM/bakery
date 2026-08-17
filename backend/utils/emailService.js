const nodemailer = require('nodemailer');

let testTransporter = null;

// Utility to send emails via Nodemailer with real SMTP support or Ethereal test preview links
const sendEmail = async ({ to, subject, text, html }) => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const service = process.env.EMAIL_SERVICE || 'gmail';

  const isPlaceholder = !user || !pass || user.includes('example.com') || pass.includes('placeholder') || pass === 'your-email-password';

  try {
    let transporter;
    let fromAddress;

    if (!isPlaceholder) {
      // Real SMTP configured (e.g. Gmail App Password)
      transporter = nodemailer.createTransport({
        service,
        auth: { user, pass },
      });
      fromAddress = `"Akash Sweets" <${user}>`;
    } else {
      // Use dynamic Ethereal Test Account so test emails are generated and viewable online for FREE
      if (!testTransporter) {
        const testAccount = await nodemailer.createTestAccount();
        testTransporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
      }
      transporter = testTransporter;
      fromAddress = `"Akash Sweets (Test)" <orders@akashsweets.com>`;
    }

    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      subject,
      text,
      html: html || (text ? `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px; border: 1px solid #eee; rounded: 10px;">${text.replace(/\n/g, '<br/>')}</div>` : undefined),
    });

    console.log(`\n✉️ [EMAIL SENT] To: ${to} | Subject: "${subject}"`);
    if (isPlaceholder) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log(`🔗 [FREE EMAIL INBOX PREVIEW]: ${previewUrl}`);
      console.log(`💡 To send to real Gmail inboxes, update EMAIL_USER & EMAIL_PASS in backend/.env\n`);
    } else {
      console.log(`✅ Message ID: ${info.messageId}\n`);
    }

    return info;
  } catch (error) {
    console.error(`❌ [EMAIL ERROR] Failed to send email to ${to}:`, error.message);
    // Print fallback email body to console so details are never lost
    console.log(`\n📋 [FALLBACK EMAIL BODY]:`);
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Content:\n${text}\n-----------------------------------\n`);
    return { status: 'failed', error: error.message };
  }
};

module.exports = sendEmail;
