const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');

// @desc    1. Create new order (The Checkout)
router.post('/', protect, async (req, res) => {
  const { orderItems, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }
  const order = new Order({
    buyer: req.user._id,
    orderItems: orderItems.map(x => ({ ...x, product: x._id, seller: x.user })),
    totalPrice,
  });
  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// @desc    2. Get logged in user orders (Customer Dashboard)
router.get('/myorders', protect, async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    3. Get stats for a specific seller (Vendor Dashboard)
router.get('/seller-stats', protect, async (req, res) => {
  const orders = await Order.find({ 'orderItems.seller': req.user._id });
  let totalRevenue = 0;
  let totalSalesCount = 0;
  let recentSales = [];

  orders.forEach(order => {
    order.orderItems.forEach(item => {
      if (item.seller.toString() === req.user._id.toString()) {
        totalRevenue += item.price * item.qty;
        totalSalesCount += item.qty;
        recentSales.push({
          product: item.name,
          amount: item.price * item.qty,
          date: order.createdAt
        });
      }
    });
  });
  res.json({ totalRevenue, totalSalesCount, recentSales: recentSales.sort((a,b) => b.date - a.date).slice(0, 10) });
});

module.exports = router;