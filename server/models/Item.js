const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['LOST', 'FOUND', 'RESOLVED'],
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Campus location is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    reporterName: {
      type: String,
      required: [true, 'Reporter name is required'],
      trim: true,
    },
    reporterContact: {
      type: String,
      required: [true, 'Reporter contact is required'],
      trim: true,
    },
    securityPrompt: {
      type: String,
      default: 'Verify unique marks with reporter',
      trim: true,
    },
    status: {
      type: String,
      enum: ['LOST', 'FOUND', 'RESOLVED'],
      default: 'LOST',
    },
    resolvedBy: {
      type: String,
      default: null,
    },
    claimantAnswer: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
