const nodemailer = require('nodemailer');
require('dotenv').config();

console.log(`[Mailer] Initializing with User: ${process.env.GMAIL_USER ? process.env.GMAIL_USER.substring(0, 3) + '***@gmail.com' : 'UNDEFINED'}`);
console.log(`[Mailer] Admin Email: ${process.env.ADMIN_EMAIL}`);

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // true for 465, false for other ports
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error('[Mailer] SMTP Connection Error:', error);
    } else {
        console.log('[Mailer] SMTP Server is ready to take our messages');
    }
});

const sendEmail = async (to, subject, html) => {
    try {
        console.log(`[Mailer] Sending email to ${to}...`);
        const info = await transporter.sendMail({
            from: `"EMBLISS" <${process.env.GMAIL_USER}>`,
            to: to,
            subject: subject,
            html: html
        });
        console.log('[Mailer] Message sent successfully!');
        console.log('[Mailer] Message ID:', info.messageId);
        return info;
    } catch (error) {
        console.error('[Mailer] specific sendMail error:', error);
        throw error;
    }
};

module.exports = { sendEmail };
