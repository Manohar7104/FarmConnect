// Cart is managed on frontend; this provides a session-based or optional backend cart.
// For simplicity, we use frontend Context. If needed, we can add cart model later.
exports.getCart = async (req, res) => {
  res.json({ success: true, cart: [] });
};
