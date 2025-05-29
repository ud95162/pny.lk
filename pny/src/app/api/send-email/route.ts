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


function generateRow(label: string, value: string | boolean | string[] | undefined) {
  return `
    <tr>
      <td style="padding: 8px; border: 1px solid #ddd; background-color: #f9f9f9; font-weight: 600; width: 40%;">${label}</td>
      <td style="padding: 8px; border: 1px solid #ddd;">${value || '-'}</td>
    </tr>
  `;
}

export async function POST(request: Request) {
  try {
    const form = await request.json();
    
    const attachments = [];

    if (form.businessRegistrationFileBase64) {
      attachments.push({
        filename: form.businessRegistrationFileName || 'BusinessRegistration.unknown',
        content: form.businessRegistrationFileBase64,
        encoding: 'base64'
      });
    }
    
    if (form.companyStampFileBase64) {
      attachments.push({
        filename: form.companyStampFileName || 'CompanyStamp.unknown',
        content: form.companyStampFileBase64,
        encoding: 'base64'
      });
    }
    
    const mailOptions = {
      from: `"Amida.lk Dealer Registration" <${process.env.EMAIL_USER}>`,
      to: `${process.env.EMAIL_USER}`, // Replace with your email
      subject: '👤New Dealer Registration Submission',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: auto; padding: 20px; border: 1px solid #e2e2e2; border-radius: 8px;">
          <h2 style="text-align: center; color: #1e40af; margin-bottom: 20px;"> Dealer Registration Submission</h2>
          <h3 style="text-align: center; color: #1e40af; margin-bottom: 20px;">Amida.lk</h3>

          <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #424242">
            ${generateRow('Company Name', form.companyName)}
            ${generateRow('Business Reg. No.', form.businessRegistrationNumber)}
            ${generateRow('Business Type', form.businessType)}
            ${generateRow('Business Nature', form.businessNature)}
            ${generateRow('Business Address', form.businessAddress)}
            ${generateRow('District', form.district)}
            ${generateRow('Contact Number', form.contactNumber)}
            ${generateRow('Email', form.email)}
      
            <tr><td colspan="2" style="padding-top: 15px;"><strong> Contact Person Details</strong></td></tr>
            ${generateRow('Name', form.contactPersonName)}
            ${generateRow('Designation', form.designation)}
            ${generateRow('Mobile', form.mobileNumber)}
            ${generateRow('WhatsApp', form.whatsappNumber)}
            ${generateRow('Email', form.contactPersonEmail)}
      
            <tr><td colspan="2" style="padding-top: 15px;"><strong> Business & Preferences</strong></td></tr>
            ${generateRow('Years in Business', form.yearsInBusiness)}
            ${generateRow('Sells Toner/Accessories', form.sellsTonerOrPrinterAccessories)}
            ${generateRow('Current Brands', form.currentBrands)}
            ${generateRow('Expected Volume', form.expectedPurchaseVolume)}
            ${generateRow('Store Type', form.storeType?.join(', '))}
            ${generateRow('Preferred Categories', form.preferredCategories?.join(', '))}
      
            <tr><td colspan="2" style="padding-top: 15px;"><strong> Declarations</strong></td></tr>
            ${generateRow('Agreed to Terms', form.agreeTerms ? '✅ Yes' : '❌ No')}
            ${generateRow('Confirmed Accuracy', form.confirmInformation ? '✅ Yes' : '❌ No')}
          </table>
        </div>
      `,
      attachments: attachments
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
} 