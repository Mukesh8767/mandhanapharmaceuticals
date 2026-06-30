import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, phone, company, subject, message } = await req.json();

    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'Required fields are missing.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS?.replace(/"/g, ''),
      },
    });

    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      replyTo: email,
      to: process.env.EMAIL_TO || 'mandhanapharmaceuticals1990@gmail.com',
      subject: `[New Inquiry] ${subject}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Inquiry | Mandhana Pharmaceuticals</title>
          <style>
            body {
              font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              background-color: #f8fafc;
              margin: 0;
              padding: 0;
              -webkit-font-smoothing: antialiased;
            }
            .email-container {
              max-width: 600px;
              margin: 40px auto;
              background-color: #ffffff;
              border-radius: 24px;
              overflow: hidden;
              box-shadow: 0 20px 25px -5px rgba(15, 118, 110, 0.08), 0 10px 10px -5px rgba(15, 118, 110, 0.04);
              border: 1px solid #e2e8f0;
            }
            .header-banner {
              background: linear-gradient(135deg, #0f766e 0%, #0d9488 50%, #14b8a6 100%);
              padding: 48px 32px;
              text-align: center;
              position: relative;
            }
            .header-banner .badge {
              display: inline-block;
              background: rgba(255, 255, 255, 0.2);
              color: #ffffff;
              font-size: 11px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.15em;
              padding: 6px 16px;
              border-radius: 9999px;
              margin-bottom: 16px;
              backdrop-filter: blur(4px);
              border: 1px solid rgba(255, 255, 255, 0.3);
            }
            .header-banner h1 {
              color: #ffffff;
              font-size: 28px;
              font-weight: 800;
              margin: 0;
              letter-spacing: -0.03em;
              line-height: 1.2;
            }
            .header-banner p {
              color: #ccfbf1;
              font-size: 14px;
              margin: 8px 0 0 0;
              font-weight: 500;
            }
            .main-content {
              padding: 40px 32px;
            }
            .card {
              background: #ffffff;
              border: 1px solid #f1f5f9;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01);
              border-radius: 18px;
              padding: 24px;
              margin-bottom: 24px;
            }
            .card-title {
              font-size: 12px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 0.08em;
              color: #0f766e;
              margin-bottom: 18px;
              border-bottom: 1px solid #f1f5f9;
              padding-bottom: 10px;
            }
            .detail-row {
              margin-bottom: 14px;
            }
            .detail-row:last-child {
              margin-bottom: 0;
            }
            .detail-label {
              font-size: 11px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              color: #64748b;
              font-weight: 700;
              margin-bottom: 4px;
            }
            .detail-val {
              font-size: 14px;
              color: #0f172a;
              font-weight: 600;
              line-height: 1.5;
            }
            .detail-val a {
              color: #0d9488;
              text-decoration: none;
            }
            .detail-val a:hover {
              text-decoration: underline;
            }
            .message-card {
              background-color: #f8fafc;
              border: 1px dashed #cbd5e1;
              border-radius: 16px;
              padding: 24px;
              margin-top: 24px;
            }
            .message-header {
              font-size: 12px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 0.08em;
              color: #475569;
              margin-bottom: 12px;
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .message-body {
              font-size: 14px;
              line-height: 1.7;
              color: #334155;
              margin: 0;
              white-space: pre-wrap;
              font-style: italic;
            }
            .footer {
              background-color: #f8fafc;
              padding: 32px;
              border-top: 1px solid #f1f5f9;
              text-align: center;
            }
            .footer p {
              margin: 0 0 8px 0;
              font-size: 12px;
              color: #94a3b8;
              line-height: 1.5;
            }
            .footer p:last-child {
              margin-bottom: 0;
            }
            .footer-brand {
              font-weight: 700;
              color: #0f766e;
            }
          </style>
        </head>
        <body>
          <div style="background-color: #f8fafc; padding: 20px 0; width: 100%;">
            <div class="email-container">
              
              <div class="header-banner">
                <div class="badge">📥 New Wholesale Lead</div>
                <h1>Procurement Enquiry Received</h1>
                <p>Mandhana Pharmaceuticals Website Submission</p>
              </div>

              <div class="main-content">
                
                <!-- Sender Details Card -->
                <div class="card">
                  <div class="card-title">Client Information</div>
                  
                  <div style="display: table; width: 100%;">
                    <div style="display: table-row;">
                      <div style="display: table-cell; width: 50%; padding-right: 12px; padding-bottom: 16px;">
                        <div class="detail-label">Client Name</div>
                        <div class="detail-val">${name}</div>
                      </div>
                      <div style="display: table-cell; width: 50%; padding-bottom: 16px;">
                        <div class="detail-label">Company Name</div>
                        <div class="detail-val">${company || '<span style="color: #94a3b8; font-weight: 400; font-style: italic;">Not Provided</span>'}</div>
                      </div>
                    </div>
                    <div style="display: table-row;">
                      <div style="display: table-cell; width: 50%; padding-right: 12px;">
                        <div class="detail-label">Email Address</div>
                        <div class="detail-val"><a href="mailto:${email}">${email}</a></div>
                      </div>
                      <div style="display: table-cell; width: 50%;">
                        <div class="detail-label">Phone Number</div>
                        <div class="detail-val"><a href="tel:${phone}">${phone}</a></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Inquiry Subject Card -->
                <div class="card" style="margin-bottom: 0;">
                  <div class="card-title">Enquiry Subject</div>
                  <div class="detail-val" style="font-size: 16px; color: #0f172a; font-weight: 700;">
                    ${subject}
                  </div>
                  
                  <!-- Message Box -->
                  <div class="message-card">
                    <div class="message-header">
                      <span>Requirement Details</span>
                    </div>
                    <p class="message-body">"${message}"</p>
                  </div>
                </div>

              </div>

              <!-- Footer -->
              <div class="footer">
                <p>This message was automatically generated and sent to you securely via the Mandhana Pharmaceuticals web portal contact form.</p>
                <p>&copy; ${new Date().getFullYear()} <span class="footer-brand">Mandhana Pharmaceuticals</span>. All rights reserved.</p>
              </div>

            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, message: 'Email sent successfully!' });
  } catch (error: any) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send email.' },
      { status: 500 }
    );
  }
}
