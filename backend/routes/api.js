const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const ShipmentController = require('../controllers/ShipmentController');
const PublicController = require('../controllers/PublicController');
const TrackingController = require('../controllers/TrackingController');
const auth = require('../middleware/authMiddleware');

// Public Routes
router.get('/track/:number', TrackingController.track);
router.post('/quote', PublicController.submitQuote);
router.post('/contact', PublicController.submitContact);

// Auth
router.post('/admin/login', AuthController.login);

// Protected Admin Routes
router.get('/admin/shipments', auth, ShipmentController.index);
router.post('/admin/shipments', auth, ShipmentController.store);
router.get('/admin/shipments/:id', auth, ShipmentController.show);
router.post('/admin/shipments/:id/status', auth, ShipmentController.updateStatus);

// Placeholder routes for others (would build controllers in real scenario)
router.get('/admin/payments', auth, (req, res) => res.json([]));
router.get('/admin/quotes', auth, (req, res) => res.json([]));
router.get('/admin/messages', auth, (req, res) => res.json([]));
router.get('/admin/settings', auth, (req, res) => res.json({}));

module.exports = router;
