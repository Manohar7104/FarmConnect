const FAQ_RESPONSES = {
  'hi': 'Hello! Welcome to FarmConnect. How can I help you today?',
  'hello': 'Hi! I\'m the FarmConnect assistant. You can ask me about orders, products, farmers, or delivery.',
  'how to order': 'Browse products on the Marketplace, add items to your cart, and checkout with your delivery address. We support Cash on Delivery.',
  'payment': 'We currently support Cash on Delivery (COD). Pay when your order is delivered.',
  'delivery': 'Delivery timing depends on the farmer and your location. You can track your order status in the Orders section.',
  'contact farmer': 'Visit the Farmer Directory to find farmers. You can also request a farm visit for certain orders.',
  'refund': 'For refunds or cancellations, contact support. You can cancel orders before they are accepted by the farmer.',
  'track order': 'Go to Orders in your dashboard and click on the order to see its status and tracking details.',
  'farm visit': 'You can request a farm visit when placing an order. The farmer will respond to your request.',
  'register': 'Click Register on the top right. Choose your role: Buyer, Farmer, or Delivery Partner.',
  'default': 'I\'m here to help! Try asking about: ordering, payment, delivery, farmer directory, farm visits, or your account. For more help, contact our support team.',
};

const getBotResponse = (message) => {
  const lower = message.toLowerCase().trim();
  for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
    if (lower.includes(key)) return response;
  }
  return FAQ_RESPONSES.default;
};

exports.chat = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message required' });
    }
    const response = getBotResponse(message);
    res.json({ success: true, response });
  } catch (error) {
    next(error);
  }
};
