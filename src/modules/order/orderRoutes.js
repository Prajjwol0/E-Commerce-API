const express = require("express");
const router = express.Router();
const orderController = require('./orderController');
const { authMiddleware, roleMiddleware } = require("../../middleware/authMiddleware");

// Only Admin can see all orders
router.get("/all", authMiddleware, roleMiddleware("admin"), orderController.getOrders);

// Logged-in users can perform these tasks:

router.post('/place', authMiddleware, orderController.postOrder); // Place order
router.put('/update/:orderId', authMiddleware, orderController.updateOrder); // Update Order
router.delete("/delete/:orderId", authMiddleware, orderController.deleteOrder); // Delete Order

module.exports = router;