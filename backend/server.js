const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config(); // Load environment variables from .env

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Database file
const LEADS_FILE = path.join(__dirname, 'leads.json');

// Initialize leads database file if it doesn't exist
if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([]));
}

// Nodemailer Setup using environment variables
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER || 'aem.solutions26@gmail.com',
        pass: process.env.GMAIL_PASS || 'YOUR_GMAIL_APP_PASSWORD_HERE'
    }
});

// Root Health Check Route
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #2563EB;">🚀 AEM Web Solutions Backend</h1>
            <p>The API server is running successfully!</p>
            <p style="color: #666;">Waiting for form submissions at POST <code>/api/contact</code>...</p>
        </div>
    `);
});

app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'All fields are required.' });
        }

        const newLead = {
            id: Date.now(),
            name,
            email,
            phone: phone || 'Not Provided',
            message,
            date: new Date().toISOString()
        };

        // 1. Save to JSON "Database"
        const leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
        leads.push(newLead);
        fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
        console.log(`New Lead Stored: ${name} (${email})`);

        // 2. Attempt to send Email (Will fail gracefully if password isn't set)
        try {
            await transporter.sendMail({
                from: 'aem.solutions26@gmail.com',
                to: 'aem.solutions26@gmail.com',
                subject: `New Lead from ${name} (AEM Web Solutions)`,
                text: `You received a new lead!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not Provided'}\nMessage: ${message}`
            });
            console.log('Email notification sent successfully.');
        } catch (emailError) {
            console.log('Email not sent (App Password missing/invalid). Saved to database anyway.');
        }

        res.status(200).json({ success: true, message: 'Message received and stored securely.' });
    } catch (error) {
        console.error('Backend Error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`\n============================================`);
    console.log(`🚀 AEM Backend Server Running!`);
    console.log(`📡 API Link: http://localhost:${PORT}/api/contact`);
    console.log(`💾 Leads are being saved automatically to: ${LEADS_FILE}`);
    console.log(`============================================\n`);
});
