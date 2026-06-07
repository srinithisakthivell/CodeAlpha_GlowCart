const express = require('express')
const Order   = require('../models/Order')
const { protect, admin } = require('../middleware/auth')
const router  = express.Router()

// POST /api/orders
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, subtotal, shippingPrice, totalPrice } = req.body
    if (!items || items.length === 0) return res.status(400).json({ message: 'No order items' })
    const order = await Order.create({
      user: req.user._id, items, shippingAddress, paymentMethod,
      subtotal, shippingPrice, totalPrice,
    })
    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// GET /api/orders/my
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// GET /api/orders/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email')
    if (!order) return res.status(404).json({ message: 'Order not found' })
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorised' })
    }
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// PUT /api/orders/:id/pay
router.put('/:id/pay', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    order.isPaid = true
    order.paidAt = Date.now()
    order.status = 'Processing'
    order.paymentResult = { id: req.body.id, status: req.body.status, updateTime: req.body.updateTime }
    const updated = await order.save()
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Admin: GET /api/orders
router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Admin: PUT /api/orders/:id/status
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    order.status = req.body.status
    if (req.body.status === 'Delivered') { order.isDelivered = true; order.deliveredAt = Date.now() }
    const updated = await order.save()
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
