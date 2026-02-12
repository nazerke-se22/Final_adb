const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// static frontend
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb+srv://242304_db_user:nazerke07@cluster0.zaheqdv.mongodb.net/food-store')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// API routes
app.use('/products', require('./routes/products'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/reviews', require('./routes/reviewRoutes'));

// main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
