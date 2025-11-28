const express = require('express');
const router = express.Router();
const cartController = require('./cartController');
const { authMiddleware } = require('../../middleware/authMiddleware');

//  authentication pani chahinxa!!
router.get('/all', authMiddleware, cartController.getAllCartItems);
router.post('/add', authMiddleware, cartController.addToCart);
router.put('/update/:id', authMiddleware, cartController.updateCartItem);
router.delete('/delete/:id', authMiddleware, cartController.deleteCartItem);

module.exports = router;