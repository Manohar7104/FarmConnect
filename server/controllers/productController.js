const Product = require('../models/Product');
const User = require('../models/User');
const FarmerProfile = require('../models/FarmerProfile');

exports.browseProducts = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, farmerId, sort, page = 1, limit = 12 } = req.query;
    const query = { isAvailable: true };
    if (search) query.$or = [
      { name: new RegExp(search, 'i') },
      { category: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
    ];
    if (category) query.category = category;
    if (farmerId) query.farmerId = farmerId;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };

    const products = await Product.find(query)
      .populate('farmerId', 'name phone')
      .sort(sortOption)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .lean();

    const total = await Product.countDocuments(query);
    res.json({
      success: true,
      products,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('farmerId', 'name phone')
      .lean();
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const farmerProfile = await FarmerProfile.findOne({ userId: product.farmerId._id });
    res.json({ success: true, product, farmerProfile: farmerProfile || null });
  } catch (error) {
    next(error);
  }
};
