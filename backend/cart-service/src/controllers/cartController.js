const Cart = require('../models/Cart');
const { userClient, productClient } = require('../grpcClients');
const mongoose = require('mongoose');

// Helper function to call gRPC with Promise
function getProductById(productId) {
  return new Promise((resolve, reject) => {
    productClient.GetProductById({ productId }, (err, response) => {
      if (err) return reject(err);
      resolve(response);
    });
  });
}

// @desc    Add item to cart
// @route   POST /
const addItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    // 1. Validate Product via gRPC
    const productData = await getProductById(productId);
    if (!productData || !productData.exists) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // 2. We trust the userId for now, but could validate via gRPC
    //    const userData = await getUserById(userId);
    //    if (!userData.exists) ...

    // 3. Find user's cart
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }

    // 4. Check if item already in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId: new mongoose.Types.ObjectId(productId),
        quantity,
        price: productData.price, // Store price from product service
        name: productData.name,
      });
    }

    const updatedCart = await cart.save();
    res.status(200).json(updatedCart);

  } catch (error) {
    console.error('gRPC or DB Error in addItem:', error);
    res.status(500).json({ message: 'Error adding item to cart', error: error.message });
  }
};

// @desc    Get user's cart
// @route   GET /:userId
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateItem = async (req, res) => {
  // ... implementation
  res.send('Update item');
};

const removeItem = async (req, res) => {
  // ... implementation
  res.send('Remove item');
};

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
};