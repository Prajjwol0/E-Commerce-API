const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true
    },
    qty: {
        type: Number,
        required: true,
        min: 1
    },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    }
},
{ timestamps: true }
)

module.exports = mongoose.model("Order", orderSchema)