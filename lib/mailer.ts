import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import dns from 'dns';

let transporter: nodemailer.Transporter | null = null;

async function getTransporter() {
  if (!transporter) {
    const hostname = process.env.SMTP_HOST || '';

    // nodemailer has no "prefer IPv4" option — it connects to whatever
    // `host` resolves to. This environment has no route to Gmail's IPv6
    // SMTP address, so resolve an IPv4 address ourselves and connect to
    // that directly, keeping `servername` set to the real hostname so
    // TLS certificate validation (SNI) still succeeds.
    let host = hostname;
    try {
      const { address } = await dns.promises.lookup(hostname, { family: 4 });
      host = address;
    } catch (error) {
      console.error('IPv4 lookup failed, falling back to hostname:', error);
    }

    const options: SMTPTransport.Options = {
      host,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      tls: {
        servername: hostname,
      },
    };
    transporter = nodemailer.createTransport(options);
  }
  return transporter;
}

export async function sendOtpEmail(to: string, code: string, fullName?: string) {
  const mail = await getTransporter();

  await mail.sendMail({
    from: `"OYO STATE COMMAND" <${process.env.SMTP_USER}>`,
    to,
    subject: 'Your Login Verification Code',
    text: `Hello ${fullName || ''},\n\nYour verification code is: ${code}\n\nThis code expires in 10 minutes. If you did not request this, please ignore this email.`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #1e3a8a;">Login Verification</h2>
        <p>Hello ${fullName || ''},</p>
        <p>Your verification code is:</p>
        <p style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #1e3a8a;">${code}</p>
        <p>This code expires in 10 minutes. If you did not request this, please ignore this email.</p>
      </div>
    `,
  });
}
