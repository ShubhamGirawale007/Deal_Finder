const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    image: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true,
      index: true
    },
    brand: {
      type: String,
      required: true,
      index: true
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5
    },
    store: {
      type: String,
      required: true,
      index: true
    },
    description: {
      type: String,
      required: true
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 95,
      index: true
    },
    productLink: {
      type: String,
      required: true
    },
    originalPrice: {
      type: Number,
      min: 0
    },
    externalId: {
      type: String,
      index: true,
      sparse: true
    },
    sourceProvider: {
      type: String,
      index: true
    },
    lastFetchedAt: {
      type: Date
    },
    groupKey: {
      type: String,
      required: true,
      index: true
    },
    specifications: {
      type: Map,
      of: String,
      default: {}
    },
    coupons: {
      type: [String],
      default: []
    },
    isTrending: {
      type: Boolean,
      default: false
    },
    stockStatus: {
      type: String,
      enum: ['In stock', 'Limited stock', 'Out of stock'],
      default: 'In stock'
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({
  title: 'text',
  category: 'text',
  brand: 'text',
  store: 'text',
  description: 'text'
});

module.exports = mongoose.model('Product', productSchema);
