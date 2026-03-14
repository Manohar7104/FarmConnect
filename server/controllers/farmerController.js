const FarmerProfile = require('../models/FarmerProfile');
const Product = require('../models/Product');
const Order = require('../models/Order');
const FarmVisitRequest = require('../models/FarmVisitRequest');

exports.createFarmerProfile = async (req, res, next) => {
  try {
    const existing = await FarmerProfile.findOne({ userId: req.user.id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Profile already exists' });
    }
    const profile = await FarmerProfile.create({ ...req.body, userId: req.user.id });
    res.status(201).json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

exports.getFarmerProfile = async (req, res, next) => {
  try {
    const profile = await FarmerProfile.findOne({ userId: req.params.userId }).populate('userId', 'name email phone');
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Farmer profile not found' });
    }
    res.json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

exports.updateFarmerProfile = async (req, res, next) => {
  try {
    const profile = await FarmerProfile.findOneAndUpdate({ userId: req.user.id }, req.body, { new: true });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }
    res.json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

exports.getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ farmerId: req.user.id }).sort('-createdAt');
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

exports.addProduct = async (req, res, next) => {
  try {
    const product = await Product.create({ ...req.body, farmerId: req.user.id });
    if (req.files && req.files.length) {
      product.images = req.files.map((f) => `/${f.path.replace(/\\/g, '/')}`);
      await product.save();
    }
    res.status(201).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, farmerId: req.user.id },
      req.body,
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, farmerId: req.user.id });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

exports.getFarmerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ farmerId: req.user.id })
      .populate('buyerId', 'name email phone')
      .populate('products.productId', 'name images')
      .sort('-createdAt');
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.acceptOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, farmerId: req.user.id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Order already processed' });
    }
    order.status = 'accepted';
    order.farmerResponse = {
      accepted: true,
      message: req.body.message || 'Order accepted',
      respondedAt: new Date(),
    };
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.rejectOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, farmerId: req.user.id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Order already processed' });
    }
    order.status = 'rejected';
    order.farmerResponse = {
      accepted: false,
      message: req.body.message || 'Order rejected',
      respondedAt: new Date(),
    };
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.updateInventory = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, farmerId: req.user.id });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    if (req.body.quantity !== undefined) product.quantity = req.body.quantity;
    if (req.body.isAvailable !== undefined) product.isAvailable = req.body.isAvailable;
    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

exports.getFarmVisitRequests = async (req, res, next) => {
  try {
    const requests = await FarmVisitRequest.find({ farmerId: req.user.id })
      .populate('buyerId', 'name email phone')
      .sort('-createdAt');
    res.json({ success: true, requests });
  } catch (error) {
    next(error);
  }
};

exports.respondFarmVisit = async (req, res, next) => {
  try {
    const { status } = req.body;
    const request = await FarmVisitRequest.findOne({ _id: req.params.id, farmerId: req.user.id });
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    request.status = status;
    request.farmerResponse = req.body.message;
    request.respondedAt = new Date();
    await request.save();
    res.json({ success: true, request });
  } catch (error) {
    next(error);
  }
};
