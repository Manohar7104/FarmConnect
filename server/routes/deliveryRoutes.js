const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect);
router.use(authorize('delivery'));
router.get('/deliveries', deliveryController.getAssignedDeliveries);
router.put('/deliveries/:id/status', deliveryController.updateDeliveryStatus);

module.exports = router;
