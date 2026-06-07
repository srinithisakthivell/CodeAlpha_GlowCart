const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true },
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
}, { timestamps: true })

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  brand:       { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  mrp:         { type: Number, required: true },
  category:    { type: String, required: true, enum: ['Skincare', 'Makeup', 'Hair Care'] },
  subcategory: { type: String, required: true },
  image:       { type: String, required: true },
  badge:       { type: String, default: '' },
  stock:       { type: Number, default: 0 },
  skinTypes:   [{ type: String }],
  concerns:    [{ type: String }],
  ingredients: [{ type: String }],
  reviews:     [reviewSchema],
  rating:      { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('Product', productSchema)
