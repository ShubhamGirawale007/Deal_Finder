const Product = require('../models/Product');
const User = require('../models/User');

const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist');
    res.json(user.wishlist);
  } catch (error) {
    next(error);
  }
};

const addToWishlist = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const exists = req.user.wishlist.some((item) => item.toString() === product._id.toString());

    if (!exists) {
      req.user.wishlist.push(product._id);
      await req.user.save();
    }

    const user = await User.findById(req.user._id).populate('wishlist');
    res.status(201).json(user.wishlist);
  } catch (error) {
    next(error);
  }
};

const removeFromWishlist = async (req, res, next) => {
  try {
    req.user.wishlist = req.user.wishlist.filter(
      (item) => item.toString() !== req.params.productId
    );
    await req.user.save();

    const user = await User.findById(req.user._id).populate('wishlist');
    res.json(user.wishlist);
  } catch (error) {
    next(error);
  }
};

module.exports = { addToWishlist, getWishlist, removeFromWishlist };
