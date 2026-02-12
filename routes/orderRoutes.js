const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Order = require('../models/Order');


// CREATE ORDER
router.post('/', async (req, res) => {
  try {
    const { items, totalAmount, userId } = req.body;

    console.log("CREATE ORDER:", userId);

    const order = new Order({
      userId: new mongoose.Types.ObjectId(userId),
      items,
      totalAmount
    });

    await order.save();

    res.json(order);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Error creating order' });
  }
});


// GET MY ORDERS
router.get('/my', async (req, res) => {
  try {
    const userId = req.query.userId;

    console.log("GET MY ORDERS USER:", userId);

    const orders = await Order.find({
      userId: new mongoose.Types.ObjectId(userId)
    });

    console.log("FOUND ORDERS:", orders.length);

    res.json(orders);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET single order by id
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;