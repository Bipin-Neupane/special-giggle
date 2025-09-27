import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: true,
    minVersion: 'TLSv1.2',
  },
});

interface DownloadLinks {
  pdf: string;
  epub?: string;
  mobi?: string;
}

export async function sendOrderConfirmation(email: string, orderId: string, downloadLinks: DownloadLinks): Promise<void> {
  if (!email || !orderId || !downloadLinks.pdf) {
    throw new Error('Invalid parameters for sending order confirmation');
  }

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Order Confirmation - Ebook Purchase',
    html: `
      <h1>Thank you for your purchase!</h1>
      <p>Your order ${orderId} has been confirmed.</p>
      <p>Download your ebook:</p>
      <ul>
        <li>PDF: <a href="${downloadLinks.pdf}">Download PDF</a></li>
        ${downloadLinks.epub ? `<li>EPUB: <a href="${downloadLinks.epub}">Download EPUB</a></li>` : ''}
        ${downloadLinks.mobi ? `<li>MOBI: <a href="${downloadLinks.mobi}">Download MOBI</a></li>` : ''}
      </ul>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Failed to send order confirmation email:', error);
    throw new Error('Failed to send confirmation email');
  }
}

export default transporter;