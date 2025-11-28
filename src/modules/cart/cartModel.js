
// >> Cart module
// GET /api/cart/all
// POST /api/cart/add (productId, qty)
// PUT /api/cart/--qty (productId, qty)

const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    productId: {
        type: String, 
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    qty: {
        type: Number,
        required: true,
        min: 1
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Cart', cartSchema);