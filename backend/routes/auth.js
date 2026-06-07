const express = require('express')
const jwt     = require('jsonwebtoken')
const User    = require('../models/User')
const { protect } = require('../middleware/auth')
const router  = express.Router()

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, skinType, concern } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'Please fill all required fields' })
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' })
    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: 'Email already registered. Please sign in.' })
    const user = await User.create({ name, email, password, skinType, concern })
    res.status(201).json({ user, token: genToken(user._id) })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Please provide email and password' })
    const user = await User.findOne({ email })
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    res.json({ user, token: genToken(user._id) })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json(req.user)
})

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    user.name     = req.body.name     || user.name
    user.skinType = req.body.skinType || user.skinType
    user.concern  = req.body.concern  || user.concern
    if (req.body.password) user.password = req.body.password
    const updated = await user.save()
    res.json({ user: updated, token: genToken(updated._id) })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

module.exports = router
