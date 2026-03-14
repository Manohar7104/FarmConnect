const mongoose = require('mongoose');

const farmVisitSchema = new mongoose.Schema({
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  preferredDate: { type: Date },
  message: { type: String },
  farmerResponse: { type: String },
  respondedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('FarmVisitRequest', farmVisitSchema);
