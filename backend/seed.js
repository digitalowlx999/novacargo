const bcrypt = require('bcryptjs');
const { Admin, SiteSetting, sequelize } = require('./models/all');

async function seed() {
    try {
        await sequelize.sync({ alter: true });

        // Admin Seeder
        const adminEmail = 'admin@novacargo.com';
        const existingAdmin = await Admin.findOne({ where: { email: adminEmail } });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await Admin.create({
                name: 'System Admin',
                email: adminEmail,
                password: hashedPassword
            });
            console.log('Admin user created.');
        }

        // Site Settings Seeder
        const settings = [
            { key: 'site_name', value: 'NovaCargo International', group: 'general' },
            { key: 'site_tagline', value: 'Moving the World, One Shipment at a Time', group: 'general' },
            { key: 'site_email', value: 'support@novacargo.com', group: 'general' },
            { key: 'site_phone', value: '+1 (800) 000-0000', group: 'general' },
            { key: 'site_primary_color', value: '#C9A84C', group: 'general' },
            // Email
            { key: 'mail_from_address', value: 'noreply@novacargo.com', group: 'email' },
            { key: 'mail_from_name', value: 'NovaCargo International', group: 'email' },
            // Payment
            { key: 'btc_enabled', value: 'true', group: 'payment' },
            { key: 'eth_enabled', value: 'true', group: 'payment' },
        ];

        for (const s of settings) {
            await SiteSetting.findOrCreate({
                where: { key: s.key },
                defaults: { value: s.value, group: s.group }
            });
        }
        console.log('Site settings seeded.');

        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
