const { DataTypes } = require('sequelize');
const { sequelize } = require('../index');

const Admin = sequelize.define('Admin', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    lastLoginAt: { type: DataTypes.DATE },
}, { timestamps: true });

const Shipment = sequelize.define('Shipment', {
    trackingNumber: { type: DataTypes.STRING, unique: true, allowNull: false },
    senderName: { type: DataTypes.STRING },
    senderEmail: { type: DataTypes.STRING },
    senderPhone: { type: DataTypes.STRING },
    senderAddress: { type: DataTypes.TEXT },
    senderCountry: { type: DataTypes.STRING },
    receiverName: { type: DataTypes.STRING },
    receiverEmail: { type: DataTypes.STRING, allowNull: false },
    receiverPhone: { type: DataTypes.STRING },
    receiverAddress: { type: DataTypes.TEXT },
    receiverCountry: { type: DataTypes.STRING },
    shippingType: { type: DataTypes.ENUM('air', 'sea', 'land'), defaultValue: 'air' },
    packageDescription: { type: DataTypes.TEXT },
    weightKg: { type: DataTypes.DECIMAL(8, 2) },
    dimensions: { type: DataTypes.STRING },
    declaredValue: { type: DataTypes.DECIMAL(12, 2) },
    currency: { type: DataTypes.STRING, defaultValue: 'USD' },
    shippingCost: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
    shippingCostPaid: { type: DataTypes.BOOLEAN, defaultValue: false },
    clearanceFee: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
    clearanceFeeRequired: { type: DataTypes.BOOLEAN, defaultValue: false },
    clearanceFeePaid: { type: DataTypes.BOOLEAN, defaultValue: false },
    currentStatus: {
        type: DataTypes.ENUM('order_received', 'processing', 'departed_origin', 'in_transit', 'arrived_destination', 'customs_hold', 'delivered'),
        defaultValue: 'order_received'
    },
    currentLocation: { type: DataTypes.STRING },
    estimatedDelivery: { type: DataTypes.DATEONLY },
    specialNotes: { type: DataTypes.TEXT },
    adminNotes: { type: DataTypes.TEXT },
}, { timestamps: true });

const TrackingUpdate = sequelize.define('TrackingUpdate', {
    status: {
        type: DataTypes.ENUM('order_received', 'processing', 'departed_origin', 'in_transit', 'arrived_destination', 'customs_hold', 'delivered'),
        allowNull: false
    },
    location: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    notifyReceiver: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { timestamps: true });

const ShipmentPayment = sequelize.define('ShipmentPayment', {
    paymentType: { type: DataTypes.ENUM('shipping_cost', 'clearance_fee'), allowNull: false },
    amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    currency: { type: DataTypes.STRING, defaultValue: 'USD' },
    paymentMethod: { type: DataTypes.ENUM('bank_transfer', 'crypto'), allowNull: false },
    cryptoCoin: { type: DataTypes.STRING },
    transactionReference: { type: DataTypes.STRING },
    paymentProof: { type: DataTypes.STRING },
    status: { type: DataTypes.ENUM('pending', 'confirmed', 'rejected'), defaultValue: 'pending' },
    confirmedAt: { type: DataTypes.DATE },
    notes: { type: DataTypes.TEXT },
}, { timestamps: true });

// Relationships
Shipment.hasMany(TrackingUpdate, { foreignKey: 'shipmentId', as: 'trackingHistory' });
TrackingUpdate.belongsTo(Shipment, { foreignKey: 'shipmentId' });

Shipment.hasMany(ShipmentPayment, { foreignKey: 'shipmentId', as: 'payments' });
ShipmentPayment.belongsTo(Shipment, { foreignKey: 'shipmentId' });

Admin.hasMany(TrackingUpdate, { foreignKey: 'updatedByAdminId' });
TrackingUpdate.belongsTo(Admin, { foreignKey: 'updatedByAdminId', as: 'updater' });

Admin.hasMany(ShipmentPayment, { foreignKey: 'confirmedByAdminId' });
ShipmentPayment.belongsTo(Admin, { foreignKey: 'confirmedByAdminId', as: 'confirmer' });

module.exports = { Admin, Shipment, TrackingUpdate, ShipmentPayment };
