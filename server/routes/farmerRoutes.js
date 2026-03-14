const express = require('express');
const router = express.Router();
const farmerController = require('../controllers/farmerController');
const { protect, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.use(protect);
router.use(authorize('farmer'));

router.post('/profile', farmerController.createFarmerProfile);
router.get('/products', farmerController.getMyProducts);
router.get('/profile/:userId', farmerController.getFarmerProfile);
router.put('/profile', farmerController.updateFarmerProfile);
router.post('/products', upload.array('images', 5), farmerController.addProduct);
router.put('/products/:id', farmerController.updateProduct);
router.delete('/products/:id', farmerController.deleteProduct);
router.get('/orders', farmerController.getFarmerOrders);
router.put('/orders/:id/accept', farmerController.acceptOrder);
router.put('/orders/:id/reject', farmerController.rejectOrder);
router.put('/products/:id/inventory', farmerController.updateInventory);
router.get('/farm-visits', farmerController.getFarmVisitRequests);
router.put('/farm-visits/:id/respond', farmerController.respondFarmVisit);

module.exports = router;
