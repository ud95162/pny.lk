import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// // Create Nodemailer transporter with Lanka Host SMTP settings
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST ,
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
    const {
      name,
      companyName,
      contactNo,
      email,
      message,
      productName,
      productBrand,
      productCategory,
      productSupports,
    } = await request.json();

    const mailOptions = {
      from: `"Amida.lk Product Inquiry" <${process.env.EMAIL_USER}>`,
      to: `${process.env.EMAIL_USER}`, // Replace with your email
      subject: `🛒 Product Inquiry - ${productName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: auto; padding: 20px; border: 1px solid #e2e2e2; border-radius: 8px;">
          <h2 style="color: #1e40af;">New Product Inquiry</h2>
          <h3 style="margin-bottom: 12px;">Product Details</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #424242;">
            <tr><td style="padding: 8px; font-weight: bold;">Name</td><td style="padding: 8px;">${productName}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Brand</td><td style="padding: 8px;">${productBrand}</td></tr>
            ${productCategory ? `<tr><td style="padding: 8px; font-weight: bold;">Category</td><td style="padding: 8px;">${productCategory}</td></tr>` : ''}
            ${productSupports ? `<tr><td style="padding: 8px; font-weight: bold;">Compatible With</td><td style="padding: 8px;">${productSupports}</td></tr>` : ''}
          </table>

          <h3 style="margin-top: 24px;color: #1e40af; margin-bottom: 12px;">Sender Details</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #424242;">
            <tr><td style="padding: 8px; font-weight: bold;">Name</td><td style="padding: 8px;">${name}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Company</td><td style="padding: 8px;">${companyName || '-'}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Contact No</td><td style="padding: 8px;">${contactNo}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Email</td><td style="padding: 8px;">${email}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Message</td><td style="padding: 8px;">${message}</td></tr>
          </table>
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