const express = require('express')
const Product = require('../models/Product')
const { protect, admin } = require('../middleware/auth')
const router  = express.Router()

// GET /api/products  — list with filters
router.get('/', async (req, res) => {
  try {
    const { category, skinType, concern, q, sort, minPrice, maxPrice, page = 1, limit = 20 } = req.query
    const filter = {}
    if (category) filter.category = category
    if (skinType)  filter.skinTypes = { $in: [skinType, 'All'] }
    if (concern)   filter.concerns  = concern
    if (minPrice || maxPrice) filter.price = {}
    if (minPrice) filter.price.$gte = Number(minPrice)
    if (maxPrice) filter.price.$lte = Number(maxPrice)
    if (q) filter.$or = [
      { name:  { $regex: q, $options: 'i' } },
      { brand: { $regex: q, $options: 'i' } },
      { subcategory: { $regex: q, $options: 'i' } },
    ]
    const sortMap = {
      popular:    { numReviews: -1 },
      rating:     { rating: -1 },
      'price-low':  { price: 1 },
      'price-high': { price: -1 },
      newest:     { createdAt: -1 },
    }
    const sortObj = sortMap[sort] || { numReviews: -1 }
    const skip  = (Number(page) - 1) * Number(limit)
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ])
    res.json({ products, total, pages: Math.ceil(total / Number(limit)), page: Number(page) })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// POST /api/products/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    const already = product.reviews.find(r => r.user.toString() === req.user._id.toString())
    if (already) return res.status(400).json({ message: 'You have already reviewed this product' })
    product.reviews.push({ user: req.user._id, name: req.user.name, rating: Number(rating), comment })
    product.numReviews = product.reviews.length
    product.rating = product.reviews.reduce((s, r) => s + r.rating, 0) / product.numReviews
    await product.save()
    res.status(201).json({ message: 'Review added' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Admin: POST /api/products
router.post('/', protect, admin, async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Admin: PUT /api/products/:id
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Admin: DELETE /api/products/:id
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ message: 'Product deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
