const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { sendEmail } = require('../config/mailer');
require('dotenv').config();

// POST /api/preorder
router.post('/preorder', async (req, res) => {
    const { productName, productPrice, customerName, phoneNumber, email, giftWrap } = req.body;

    // 1. Validation
    if (!productName || !productPrice || !customerName || !phoneNumber || !email || !giftWrap) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required.'
        });
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email address format.'
        });
    }

    try {
        // 2. Insert into Database
        const query = `
            INSERT INTO preorders 
            (product_name, product_price, customer_name, phone_number, email, gift_wrap) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        await db.execute(query, [
            productName,
            productPrice,
            customerName,
            phoneNumber,
            email,
            giftWrap
        ]);

        // 3. Send Customer Confirmation Email
        // STRICT: We await this. If it fails, we catch the error below and return 500.
        const customerSubject = 'Your EMBLISS Preorder is Confirmed 💖';
        const customerHtml = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2 style="color: #fb6f92;">Hi ${customerName},</h2>
                <p>Thank you for your preorder with EMBLISS 💗</p>
                <div style="background-color: #fff0f3; padding: 15px; border-radius: 10px; margin: 20px 0;">
                    <p><strong>Product:</strong> ${productName}</p>
                    <p><strong>Price:</strong> ₹${productPrice}</p>
                    <p><strong>Gift Wrap:</strong> ${giftWrap}</p>
                </div>
                <p>We’ve received your request and will contact you shortly.</p>
                <p>With love,<br><strong>EMBLISS 💖</strong></p>
            </div>
        `;

        await sendEmail(email, customerSubject, customerHtml);

        // 4. Send Admin Notification Email
        // STRICT: We await this too.
        const adminEmail = process.env.ADMIN_EMAIL;
        if (adminEmail) {
            const adminSubject = 'New Preorder Received – EMBLISS';
            const adminHtml = `
                <div style="font-family: Arial, sans-serif;">
                    <h2>New Preorder Alert 🚨</h2>
                    <p><strong>Product:</strong> ${productName}</p>
                    <p><strong>Price:</strong> ₹${productPrice}</p>
                    <hr>
                    <h3>Customer Details:</h3>
                    <p><strong>Name:</strong> ${customerName}</p>
                    <p><strong>Phone:</strong> ${phoneNumber}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Gift Wrap:</strong> ${giftWrap}</p>
                </div>
            `;
            await sendEmail(adminEmail, adminSubject, adminHtml);
        }

        // 5. Success Response
        res.status(201).json({
            success: true,
            message: 'Preorder submitted successfully!'
        });

    } catch (error) {
        console.error('[Preorder API Error]:', error);

        // If it's an email error, it might not have a statusCode, so we default to 500
        res.status(500).json({
            success: false,
            message: 'Internal server error. Failed to process preorder or send emails.',
            error: error.message // Sending error message for debugging
        });
    }
});

// POST /api/test-email
router.post('/test-email', async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: "Email required" });

    try {
        await sendEmail(email, "Test Email from Embliss", "<p>This is a <strong>test email</strong> to verify SMTP settings.</p>");
        res.status(200).json({ success: true, message: "Test email sent successfully!" });
    } catch (error) {
        console.error("Test Email Failed:", error);
        res.status(500).json({ success: false, message: "Failed to send email", error: error.message });
    }
});

module.exports = router;
