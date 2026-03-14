const Order = require('../models/Order');
const Product = require('../models/Product');
const FarmVisitRequest = require('../models/FarmVisitRequest');

exports.placeOrder = async (req, res, next) => {
  try {
    const { products, deliveryAddress, farmVisitRequest } = req.body;
    if (!products || !products.length || !deliveryAddress) {
      return res.status(400).json({ success: false, message: 'Products and delivery address required' });
    }

    let totalPrice = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
      }
      if (product.farmerId.toString() !== item.farmerId) {
        return res.status(400).json({ success: false, message: 'Invalid product-farmer combination' });
      }
      if (product.quantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.quantity}`,
        });
      }
      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;
      orderProducts.push({
        productId: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        unit: product.unit,
      });
      product.quantity -= item.quantity;
      await product.save();
    }

    const farmerId = products[0].farmerId;
    const order = await Order.create({
      buyerId: req.user.id,
      farmerId,
      products: orderProducts,
      totalPrice,
      status: 'pending',
      paymentStatus: 'cod',
      deliveryAddress,
      farmVisitRequest: farmVisitRequest || { requested: false },
    });

    if (farmVisitRequest && farmVisitRequest.requested) {
      await FarmVisitRequest.create({
        buyerId: req.user.id,
        farmerId,
        status: 'pending',
        preferredDate: farmVisitRequest.preferredDate,
        message: farmVisitRequest.message,
      });
    }

    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.getBuyerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ buyerId: req.user.id })
      .populate('farmerId', 'name phone')
      .populate('deliveryPartner', 'name phone')
      .sort('-createdAt');
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.trackOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, buyerId: req.user.id })
      .populate('farmerId', 'name phone')
      .populate('deliveryPartner', 'name phone');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, buyerId: req.user.id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (!['pending', 'accepted'].includes(order.status)) {
      return res.status(400).json({ success: false, message: 'Cannot cancel order at this stage' });
    }
    for (const item of order.products) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { quantity: item.quantity } });
    }
    order.status = 'cancelled';
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
