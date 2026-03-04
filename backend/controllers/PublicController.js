const { Quote, ContactMessage } = require('../models/all');
const NotificationService = require('../services/NotificationService');

class PublicController {
    async submitQuote(req, res) {
        try {
            const quote = await Quote.create({ ...req.body, ipAddress: req.ip });
            // Notify Admin
            NotificationService.sendEmail(process.env.MAIL_FROM, 'New Quote Received', `A new quote request from ${quote.fullName}`);
            res.status(201).json({ message: 'Quote submitted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }

    async submitContact(req, res) {
        try {
            const message = await ContactMessage.create({ ...req.body, ipAddress: req.ip });
            NotificationService.sendEmail(process.env.MAIL_FROM, 'New Contact Message', `Message from ${message.name}: ${message.subject}`);
            res.status(201).json({ message: 'Message sent successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }
}

module.exports = new PublicController();
