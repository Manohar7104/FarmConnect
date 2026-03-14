const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const FarmerProfile = require('../models/FarmerProfile');

exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    const users = await User.find(query).select('-password').skip((page - 1) * limit).limit(Number(limit)).lean();
    const total = await User.countDocuments(query);
    res.json({ success: true, users, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive, role: req.body.role }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().populate('farmerId', 'name email').sort('-createdAt').limit(100).lean();
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

exports.deleteProductAdmin = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('buyerId farmerId deliveryPartner', 'name email').sort('-createdAt').limit(100).lean();
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.assignDeliveryPartner = async (req, res, next) => {
  try {
    const { deliveryPartnerId } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (!['accepted', 'ready'].includes(order.status)) {
      return res.status(400).json({ success: false, message: 'Order not ready for delivery assignment' });
    }
    order.deliveryPartner = deliveryPartnerId;
    order.status = 'assigned';
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.getAnalytics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalFarmers = await User.countDocuments({ role: 'farmer' });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const deliveredOrders = await Order.countDocuments({ status: 'delivered' });
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]);

    const ordersByStatus = await Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const productsByCategory = await Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]);

    res.json({
      success: true,
      analytics: {
        totalUsers,
        totalFarmers,
        totalProducts,
        totalOrders,
        deliveredOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        ordersByStatus,
        productsByCategory,
      },
    });
  } catch (error) {
    next(error);
  }
};
