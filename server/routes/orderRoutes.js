const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect);
router.post('/', authorize('buyer'), orderController.placeOrder);
router.get('/buyer', authorize('buyer'), orderController.getBuyerOrders);
router.get('/buyer/:id', authorize('buyer'), orderController.trackOrder);
router.put('/buyer/:id/cancel', authorize('buyer'), orderController.cancelOrder);

module.exports = router;
