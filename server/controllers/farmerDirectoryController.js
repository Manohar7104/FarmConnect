const User = require('../models/User');
const FarmerProfile = require('../models/FarmerProfile');
const Product = require('../models/Product');

exports.getFarmerDirectory = async (req, res, next) => {
  try {
    const { search, crop, pincode, page = 1, limit = 12 } = req.query;
    const query = { role: 'farmer', isActive: true };
    const userQuery = {};
    if (search) userQuery.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const farmers = await User.find({ ...query, ...userQuery }).select('name email phone location').lean();
    const farmerIds = farmers.map((f) => f._id);

    let profiles = await FarmerProfile.find({ userId: { $in: farmerIds } }).populate('userId', 'name phone').lean();
    if (crop) {
      profiles = profiles.filter((p) => p.crops && p.crops.some((c) => c.toLowerCase().includes(crop.toLowerCase())));
    }
    if (pincode) {
      profiles = profiles.filter((p) => p.farmLocation?.pincode === pincode);
    }

    const result = profiles.slice((page - 1) * limit, page * limit);
    const total = profiles.length;

    res.json({
      success: true,
      farmers: result,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};
