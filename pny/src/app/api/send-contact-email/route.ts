import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// // Create Nodemailer transporter with Lanka Host SMTP settings
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: parseInt(process.env.SMTP_PORT || '465', 10),
//   secure: true,
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASSWORD
//   }
// });

// Create Nodemailer transporter with Gmail 
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const { name, email, phone, message } = await request.json();

    const mailOptions = {
      from: `"Amida.lk Contact Form" <${process.env.EMAIL_USER}>`,
      to: `${process.env.EMAIL_USER}`, // Replace with your email
      subject: '📞 New Contact Form Submission - Amida.lk',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 300px; margin: auto; padding: 20px; border: 1px solid #e2e2e2; border-radius: 8px;">
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <h2 style="color: #1e40af;">New Contact Inquiry</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #424242;">
              <tr>
                <td style="padding: 8px; font-weight: bold; width: 25%;">Name</td>
                <td style="padding: 8px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Email</td>
                <td style="padding: 8px;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Phone</td>
                <td style="padding: 8px;">${phone || '-'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Message</td>
                <td style="padding: 8px;">${message}</td>
              </tr>
            </table>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
} 