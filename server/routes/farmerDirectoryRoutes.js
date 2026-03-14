const express = require('express');
const router = express.Router();
const { getFarmerDirectory } = require('../controllers/farmerDirectoryController');

router.get('/', getFarmerDirectory);

module.exports = router;
