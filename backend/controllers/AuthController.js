const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Admin, ActivityLog } = require('../models/all');

class AuthController {
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const admin = await Admin.findOne({ where: { email } });

            if (!admin || !(await bcrypt.compare(password, admin.password))) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET, { expiresIn: '24h' });

            admin.lastLoginAt = new Date();
            await admin.save();

            await ActivityLog.create({
                adminId: admin.id,
                action: 'login',
                ipAddress: req.ip,
                description: 'Admin logged in'
            });

            res.json({ token, admin: { id: admin.id, name: admin.name, email: admin.email } });
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }

    async logout(req, res) {
        // Client side removes token, but we can log it
        res.json({ message: 'Logged out successfully' });
    }
}

module.exports = new AuthController();
