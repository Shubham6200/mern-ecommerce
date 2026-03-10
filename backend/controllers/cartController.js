const Cart = require("../models/Cart");


exports.addToCart = async (req, res) => {

  try {

    const { productId } = req.body;

    const userId = req.user._id;

    let cartItem = await Cart.findOne({
      user: userId,
      product: productId
    });

    if (cartItem) {

      cartItem.quantity += 1;

      await cartItem.save();

      return res.json(cartItem);
    }

    cartItem = await Cart.create({
      user: userId,
      product: productId,
      quantity: 1
    });

    res.json(cartItem);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};

exports.removeFromCart = async (req, res) => {
  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({ message: "Item removed" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {

    const cart = await Cart.find({ user: req.user.id })
      .populate("product");

    res.json(cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuantity = async (req, res) => {
  try {

    const { quantity } = req.body;

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    cartItem.quantity = quantity;

    await cartItem.save();

    res.json(cartItem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};