const mongoose = require('mongoose');

const searchCacheSchema = new mongoose.Schema(
  {
    cacheKey: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    query: {
      type: String,
      required: true,
      trim: true
    },
    filters: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    products: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },
    providerStatus: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },
    source: {
      type: String,
      enum: ['providers', 'database'],
      default: 'database'
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('SearchCache', searchCacheSchema);
