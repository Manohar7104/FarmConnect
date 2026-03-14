const express = require('express');
const router = express.Router();
const { browseProducts, getProduct } = require('../controllers/productController');

router.get('/', browseProducts);
router.get('/:id', getProduct);

module.exports = router;
