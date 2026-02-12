const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

/*ADD REVIEW POST /reviews*/
router.post('/', async (req, res) => {
  try {
    const { userId, productId, rating, comment } = req.body;

    const review = new Review({
      userId,
      productId,
      rating,
      comment
    });

    await review.save();
    res.json(review);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/*GET REVIEWS BY PRODUCT GET /reviews/:productId*/
const mongoose = require('mongoose');

router.get('/:productId', async (req, res) => {
  try {

    const reviews = await Review.find({
      productId: new mongoose.Types.ObjectId(req.params.productId)
    });

    res.json(reviews);

  } catch(err){
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
