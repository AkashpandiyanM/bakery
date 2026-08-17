/**
 * WhatsApp Notification Utility
 * Uses Twilio to send WhatsApp messages.
 *
 * SETUP:
 * 1. Create a free account at https://www.twilio.com
 * 2. Get your Account SID and Auth Token from the Twilio Console
 * 3. Enable WhatsApp Sandbox at https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
 * 4. Add to your .env file:
 *    TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
 *    TWILIO_AUTH_TOKEN=your_auth_token
 *    TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
 *    ADMIN_WHATSAPP_NUMBER=whatsapp:+91XXXXXXXXXX
 *
 * Note: In Sandbox mode, customers must first send "join <keyword>" to the Twilio number.
 * For production, apply for a Twilio WhatsApp sender.
 */

let twilioClient = null;

const initTwilio = () => {
  if (twilioClient) return twilioClient;
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (sid && token && sid.startsWith('AC')) {
    try {
      twilioClient = require('twilio')(sid, token);
    } catch {
      console.warn('[WhatsApp] Twilio package not installed. Run: npm install twilio');
    }
  }
  return twilioClient;
};

/**
 * Send a WhatsApp message
 * @param {string} to - Recipient in format "whatsapp:+91XXXXXXXXXX"
 * @param {string} message - Message body text
 */
const sendWhatsApp = async (to, message) => {
  const client = initTwilio();
  const from = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886';

  if (!client) {
    // Graceful fallback — log message when Twilio is not configured
    console.log('\n📱 [WhatsApp Notification — Not Sent (Twilio not configured)]');
    console.log(`To: ${to}`);
    console.log(`Message:\n${message}\n`);
    return { success: false, reason: 'Twilio not configured' };
  }

  try {
    const msg = await client.messages.create({ from, to, body: message });
    console.log(`[WhatsApp] Message sent to ${to} — SID: ${msg.sid}`);
    return { success: true, sid: msg.sid };
  } catch (error) {
    console.error(`[WhatsApp] Failed to send to ${to}:`, error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendWhatsApp };
