const { DataTypes } = require('sequelize');
const { sequelize } = require('../index');

const Quote = sequelize.define('Quote', {
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING },
    originCountry: { type: DataTypes.STRING },
    destinationCountry: { type: DataTypes.STRING },
    shippingType: { type: DataTypes.ENUM('air', 'sea', 'land'), defaultValue: 'air' },
    packageDescription: { type: DataTypes.TEXT },
    estimatedWeight: { type: DataTypes.STRING },
    additionalNotes: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('new', 'reviewed', 'responded'), defaultValue: 'new' },
    ipAddress: { type: DataTypes.STRING },
}, { timestamps: true });

const SiteSetting = sequelize.define('SiteSetting', {
    key: { type: DataTypes.STRING, unique: true, allowNull: false },
    value: { type: DataTypes.TEXT },
    group: { type: DataTypes.STRING },
}, { timestamps: true });

const ActivityLog = sequelize.define('ActivityLog', {
    action: { type: DataTypes.STRING, allowNull: false },
    modelType: { type: DataTypes.STRING },
    modelId: { type: DataTypes.BIGINT },
    description: { type: DataTypes.TEXT },
    ipAddress: { type: DataTypes.STRING },
}, { timestamps: true });

const ContactMessage = sequelize.define('ContactMessage', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING },
    subject: { type: DataTypes.STRING },
    message: { type: DataTypes.TEXT },
    ipAddress: { type: DataTypes.STRING },
    readAt: { type: DataTypes.DATE },
}, { timestamps: true });

const { Admin } = require('./index');
Admin.hasMany(ActivityLog, { foreignKey: 'adminId' });
ActivityLog.belongsTo(Admin, { foreignKey: 'adminId', as: 'admin' });

module.exports = { Quote, SiteSetting, ActivityLog, ContactMessage };
