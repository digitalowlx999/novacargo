const { Shipment, TrackingUpdate, ActivityLog } = require('../models/all');
const ShipmentService = require('../services/ShipmentService');
const NotificationService = require('../services/NotificationService');

class ShipmentController {
    async index(req, res) {
        try {
            const shipments = await Shipment.findAll({
                order: [['createdAt', 'DESC']]
            });
            res.json(shipments);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params;
            const shipment = await Shipment.findByPk(id, {
                include: [
                    { model: TrackingUpdate, as: 'trackingHistory' }
                ],
                order: [[{ model: TrackingUpdate, as: 'trackingHistory' }, 'createdAt', 'DESC']]
            });
            if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
            res.json(shipment);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }

    async store(req, res) {
        try {
            const trackingNumber = await ShipmentService.generateTrackingNumber();
            const shipment = await Shipment.create({ ...req.body, trackingNumber });

            await TrackingUpdate.create({
                shipmentId: shipment.id,
                status: 'order_received',
                location: shipment.senderCountry,
                description: 'Shipment order received and processing',
                updatedByAdminId: req.adminId
            });

            // Send Email (async)
            NotificationService.sendEmail(shipment.receiverEmail, 'Shipment Created', `Your shipment ${trackingNumber} has been created.`);

            await ActivityLog.create({
                adminId: req.adminId,
                action: 'create_shipment',
                modelType: 'Shipment',
                modelId: shipment.id,
                description: `Created shipment ${trackingNumber}`
            });

            res.status(201).json(shipment);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }

    async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const { status, location, description, notifyReceiver } = req.body;
            const shipment = await Shipment.findByPk(id);
            if (!shipment) return res.status(404).json({ message: 'Not found' });

            shipment.currentStatus = status;
            shipment.currentLocation = location;
            await shipment.save();

            await TrackingUpdate.create({
                shipmentId: id,
                status,
                location,
                description,
                updatedByAdminId: req.adminId
            });

            if (notifyReceiver) {
                NotificationService.sendEmail(shipment.receiverEmail, 'Tracking Updated', `Status: ${status}\nLocation: ${location}`);
            }

            res.json(shipment);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }
}

module.exports = new ShipmentController();
