import twilio from 'twilio';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { firstName, lastName, phone, address, issue } = req.body;

  if (!firstName || !lastName || !phone || !address || !issue) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
  const destinationPhoneNumber = process.env.DESTINATION_PHONE_NUMBER;

  if (!accountSid || !authToken || !twilioPhoneNumber || !destinationPhoneNumber) {
    console.error('Twilio environment variables are missing');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const client = twilio(accountSid, authToken);

  const messageBody = `New Lead!\nName: ${firstName} ${lastName}\nPhone: ${phone}\nAddress: ${address}\nIssue: ${issue}`;

  try {
    const message = await client.messages.create({
      body: messageBody,
      from: twilioPhoneNumber,
      to: destinationPhoneNumber,
    });
    
    console.log('Message sent successfully:', message.sid);
    return res.status(200).json({ success: true, messageId: message.sid });
  } catch (error) {
    console.error('Error sending message:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
}
