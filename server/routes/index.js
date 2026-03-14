const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/farmer', require('./farmerRoutes'));
router.use('/products', require('./productRoutes'));
router.use('/orders', require('./orderRoutes'));
router.use('/delivery', require('./deliveryRoutes'));
router.use('/admin', require('./adminRoutes'));
router.use('/recommendations', require('./recommendationRoutes'));
router.use('/farmers', require('./farmerDirectoryRoutes'));
router.use('/chatbot', require('./chatbotRoutes'));
router.use('/notifications', require('./notificationRoutes'));

module.exports = router;
