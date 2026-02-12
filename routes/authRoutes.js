const express = require('express');
const router = express.Router();
const User = require('../models/User');


// REGISTER
router.post('/register', async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.json({ message: 'User registered successfully' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// LOGIN
router.post('/login', async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    res.json({
      userId: user._id,
      email: user.email,
      name: user.name
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

module.exports = router;