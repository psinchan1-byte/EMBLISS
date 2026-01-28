const express = require('express');
const router = express.Router();
const { sendEmail } = require('../config/mailer');
require('dotenv').config();

// POST /api/contact
router.post('/contact', async (req, res) => {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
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
        // Send email to admin
        const adminEmail = 'embliss26@gmail.com';
        const subject = 'New Contact Message – EMBLISS';
        const html = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2 style="color: #fb6f92;">New Contact Message</h2>
                <div style="background-color: #fff0f3; padding: 20px; border-radius: 10px; margin: 20px 0;">
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <hr style="border: none; border-top: 1px solid #fb6f92; margin: 15px 0;">
                    <p><strong>Message:</strong></p>
                    <p style="white-space: pre-wrap;">${message}</p>
                </div>
                <p style="color: #999; font-size: 0.9rem;">This message was sent from the EMBLISS Contact Form</p>
            </div>
        `;

        await sendEmail(adminEmail, subject, html);

        // Success Response
        res.status(200).json({
            success: true,
            message: 'Message sent successfully'
        });

    } catch (error) {
        console.error('[Contact API Error]:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to send message',
            error: error.message
        });
    }
});

module.exports = router;
