const CartItem = require("../models/Cart");

// ➤ Add to Cart
exports.addToCart = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    let item = await CartItem.findOne({ userId, productId });

    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      const product = req.body.product;  // frontend must also send product details
      item = await CartItem.create({
        userId,
        productId,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    res.json({ success: true, message: "Added to cart" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➤ Get Cart Items
exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.find({ userId: req.params.userId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➤ Update Quantity
exports.updateQuantity = async (req, res) => {
  try {
    const { cartId, quantity } = req.body;

    if (quantity <= 0) {
      await CartItem.findByIdAndDelete(cartId);
      return res.json({ message: "Item removed" });
    }

    await CartItem.findByIdAndUpdate(cartId, { quantity });
    res.json({ message: "Quantity updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➤ Remove Item
exports.removeFromCart = async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.cartId);
    res.json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
