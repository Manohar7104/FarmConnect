const Product = require('../models/Product');
const Order = require('../models/Order');
const FarmerProfile = require('../models/FarmerProfile');
const User = require('../models/User');

const SEASONAL_MAP = {
  1: ['wheat', 'mustard', 'vegetables'],
  2: ['wheat', 'vegetables'],
  3: ['mango', 'vegetables', 'grains'],
  4: ['mango', 'vegetables', 'summer crops'],
  5: ['mango', 'vegetables'],
  6: ['rice', 'vegetables', 'monsoon crops'],
  7: ['rice', 'vegetables'],
  8: ['rice', 'vegetables'],
  9: ['rice', 'vegetables'],
  10: ['vegetables', 'rice'],
  11: ['vegetables', 'wheat'],
  12: ['wheat', 'vegetables'],
};

exports.getRecommendations = async (req, res, next) => {
  try {
    const { type } = req.query;
    const month = new Date().getMonth() + 1;
    const seasonalCrops = SEASONAL_MAP[month] || ['vegetables'];

    let products = [];

    if (type === 'seasonal') {
      products = await Product.find({
        isAvailable: true,
        category: { $in: seasonalCrops },
      })
        .populate('farmerId', 'name')
        .limit(10)
        .lean();
    } else if (type === 'trending') {
      const topOrdered = await Order.aggregate([
        { $unwind: '$products' },
        { $group: { _id: '$products.productId', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]);
      const ids = topOrdered.map((o) => o._id).filter(Boolean);
      if (ids.length) {
        products = await Product.find({ _id: { $in: ids }, isAvailable: true })
          .populate('farmerId', 'name')
          .lean();
        products.sort((a, b) => ids.indexOf(a._id.toString()) - ids.indexOf(b._id.toString()));
      }
    } else if (type === 'nearby' && req.user && req.user.location && req.user.location.pincode) {
      const userPincode = req.user.location.pincode;
      const profiles = await FarmerProfile.find({ 'farmLocation.pincode': userPincode });
      const farmerIds = profiles.map((p) => p.userId);
      if (farmerIds.length) {
        products = await Product.find({ farmerId: { $in: farmerIds }, isAvailable: true })
          .populate('farmerId', 'name')
          .limit(10)
          .lean();
      }
    }

    if (products.length === 0 && type !== 'nearby') {
      products = await Product.find({ isAvailable: true })
        .populate('farmerId', 'name')
        .limit(10)
        .sort('-views')
        .lean();
    }

    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};
