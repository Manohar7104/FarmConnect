const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/auth');

router.get('/:id', getProfile);
router.put('/update', protect, updateProfile);

module.exports = router;
