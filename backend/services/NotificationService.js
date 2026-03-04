const nodemailer = require('nodemailer');
const { SiteSetting } = require('../models/all');

class NotificationService {
    async getTransporter() {
        const settings = await SiteSetting.findAll({ where: { group: 'email' } });
        const config = settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});

        return nodemailer.createTransport({
            host: config.mail_host || process.env.MAIL_HOST,
            port: config.mail_port || process.env.MAIL_PORT,
            secure: config.mail_port == 465,
            auth: {
                user: config.mail_username || process.env.MAIL_USER,
                pass: config.mail_password || process.env.MAIL_PASS,
            },
        });
    }

    async sendEmail(to, subject, html) {
        try {
            const transporter = await this.getTransporter();
            const from = (await SiteSetting.findOne({ where: { key: 'mail_from_address' } }))?.value || process.env.MAIL_FROM;
            const fromName = (await SiteSetting.findOne({ where: { key: 'mail_from_name' } }))?.value || 'NovaCargo International';

            await transporter.sendMail({
                from: `"${fromName}" <${from}>`,
                to,
                subject,
                html,
            });
        } catch (error) {
            console.error('Email sending failed:', error);
        }
    }
}

module.exports = new NotificationService();
