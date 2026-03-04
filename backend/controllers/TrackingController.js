const { Shipment, TrackingUpdate } = require('../models/all');

class TrackingController {
    async track(req, res) {
        try {
            const { number } = req.params;
            const shipment = await Shipment.findOne({
                where: { trackingNumber: number },
                include: [{
                    model: TrackingUpdate,
                    as: 'trackingHistory',
                    order: [['createdAt', 'DESC']]
                }]
            });

            if (!shipment) {
                return res.status(404).json({ message: 'Shipment not found' });
            }

            res.json(shipment);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }
}

module.exports = new TrackingController();
