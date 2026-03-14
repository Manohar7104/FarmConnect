const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/users', adminController.getAllUsers);
router.put('/users/:id', adminController.updateUser);
router.get('/products', adminController.getAllProducts);
router.delete('/products/:id', adminController.deleteProductAdmin);
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:id/assign-delivery', adminController.assignDeliveryPartner);
router.get('/analytics', adminController.getAnalytics);

module.exports = router;
