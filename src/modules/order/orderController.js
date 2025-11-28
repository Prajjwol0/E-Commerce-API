const Order = require("./orderModel");

// Post Order:
exports.postOrder = async (req, res) => {
  try {
    const { productId, qty, status } = req.body;
    if (!productId || !qty || !status) {
      return res
        .status(400)
        .json({ message: "productId, qty and status required" });
    }

    const postOrder = await Order.create({
      productId,
      qty,
      status,
    });
    res.status(200).json({ message: "Order placed: ", postOrder });
  } catch (error) {
    console.log("Error placing order: ", error);
    res.status(500).json({ message: "Error placing order: ", error });
  }
};

// Fetch all Orders:
exports.getOrders = async (req, res) => {
  try {
    const allOrders = await Order.find();
    res.status(200).json({ message: "All Orders: ", allOrders });
  } catch (error) {
    console.log("Error fetching orders: ", error);
    res.status(500).json({ message: "Error fetching orders: ", error });
  }
};

// Update Order:
exports.updateOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    if (!orderId)
      return res.status(400).json({ message: "Invalid Order ID" });
    
    const { productId, qty, status } = req.body;
    if (!productId || !qty || !status) {
      return res
        .status(400)
        .json({ message: "productId, qty and status required" });
    }
    
    const updated = await Order.findByIdAndUpdate(
      orderId,
      {
        productId,
        qty,
        status,
      },
      {
        new: true,
      }
    );
    res.status(200).json({ message: "Order updated: ", updated });
  } catch (error) {
    console.log("Error updating order: ", error);
    res.status(500).json({ message: "Error updating order: ", error });
  }
};

// Delete Order:
exports.deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    if (!orderId)
      return res.status(400).json({ message: "Invalid Order ID" });

    const deleted = await Order.findByIdAndDelete(orderId);
    res.status(200).json({ message: "Order deleted: ", deleted });
  } catch (error) {
    console.log("Error deleting order: ", error);
    res.status(500).json({ message: "Error deleting order: ", error });
  }
};