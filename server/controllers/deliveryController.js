const Order = require('../models/Order');

exports.getAssignedDeliveries = async (req, res, next) => {
  try {
    const orders = await Order.find({ deliveryPartner: req.user.id })
      .populate('buyerId', 'name phone')
      .populate('farmerId', 'name phone')
      .sort('-createdAt');
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.updateDeliveryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['assigned', 'in_transit', 'delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const order = await Order.findOne({ _id: req.params.id, deliveryPartner: req.user.id });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    order.status = status;
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
