const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name:     String,
  image:    String,
  price:    Number,
  qty:      Number,
})

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  shippingAddress: {
    name:    String,
    phone:   String,
    address: String,
    city:    String,
    state:   String,
    pin:     String,
  },
  paymentMethod:  { type: String, required: true },
  paymentResult:  { id: String, status: String, updateTime: String },
  subtotal:       { type: Number, required: true },
  shippingPrice:  { type: Number, default: 0 },
  totalPrice:     { type: Number, required: true },
  isPaid:         { type: Boolean, default: false },
  paidAt:         Date,
  isDelivered:    { type: Boolean, default: false },
  deliveredAt:    Date,
  status:         { type: String, enum: ['Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'], default: 'Processing' },
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)
