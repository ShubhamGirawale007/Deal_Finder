const Product = require('../models/Product');
const User = require('../models/User');

const serializeAlerts = (alerts) =>
  alerts.map((alert) => ({
    id: alert._id,
    product: alert.product,
    targetPrice: alert.targetPrice,
    isActive: alert.isActive,
    createdAt: alert.createdAt,
    shouldNotify:
      alert.isActive && alert.product && Number(alert.product.price) <= Number(alert.targetPrice)
  }));

const getAlerts = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('alerts.product');
    res.json(serializeAlerts(user.alerts));
  } catch (error) {
    next(error);
  }
};

const createAlert = async (req, res, next) => {
  try {
    const { productId, targetPrice } = req.body;

    if (!productId || !targetPrice) {
      return res.status(400).json({ message: 'Product and target price are required' });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const existing = req.user.alerts.find(
      (alert) => alert.product.toString() === product._id.toString()
    );

    if (existing) {
      existing.targetPrice = Number(targetPrice);
      existing.isActive = true;
    } else {
      req.user.alerts.push({
        product: product._id,
        targetPrice: Number(targetPrice)
      });
    }

    await req.user.save();

    const user = await User.findById(req.user._id).populate('alerts.product');
    res.status(201).json(serializeAlerts(user.alerts));
  } catch (error) {
    next(error);
  }
};

const updateAlert = async (req, res, next) => {
  try {
    const alert = req.user.alerts.id(req.params.alertId);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    if (req.body.targetPrice) {
      alert.targetPrice = Number(req.body.targetPrice);
    }

    if (typeof req.body.isActive === 'boolean') {
      alert.isActive = req.body.isActive;
    }

    await req.user.save();
    const user = await User.findById(req.user._id).populate('alerts.product');
    res.json(serializeAlerts(user.alerts));
  } catch (error) {
    next(error);
  }
};

const deleteAlert = async (req, res, next) => {
  try {
    req.user.alerts = req.user.alerts.filter(
      (alert) => alert._id.toString() !== req.params.alertId
    );
    await req.user.save();

    const user = await User.findById(req.user._id).populate('alerts.product');
    res.json(serializeAlerts(user.alerts));
  } catch (error) {
    next(error);
  }
};

module.exports = { createAlert, deleteAlert, getAlerts, updateAlert };
