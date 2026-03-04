const crypto = require('crypto');
const { Shipment } = require('../models/all');

class ShipmentService {
    async generateTrackingNumber() {
        let trackingNumber;
        let exists = true;

        while (exists) {
            const randomStr = crypto.randomBytes(4).toString('hex').toUpperCase();
            trackingNumber = `NC-${new Date().getFullYear()}-${randomStr}`;
            const shipment = await Shipment.findOne({ where: { trackingNumber } });
            if (!shipment) exists = false;
        }

        return trackingNumber;
    }

    getStatusColor(status) {
        const colors = {
            order_received: 'blue',
            processing: 'indigo',
            departed_origin: 'amber',
            in_transit: 'blue',
            arrived_destination: 'emerald',
            customs_hold: 'rose',
            delivered: 'green'
        };
        return colors[status] || 'gray';
    }
}

module.exports = new ShipmentService();
