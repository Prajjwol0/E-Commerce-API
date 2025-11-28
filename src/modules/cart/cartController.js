
const Cart=require('./cartModel')
const Product=require('../product/productModel')

// GET all cart items for logged-in user
exports.getAllCartItems = async (req,res)=>{
    try {
        const userId=req.user._id
        const cartItems=await Cart.find({userId})
         res.status(200).json({ message: "Cart items:", cartItems });
    } catch (error) {
         console.log("Error fetching cart: ", error);
        res.status(500).json({ message: "Error fetching cart", error });
    }
}

// Post to Cart
exports.addToCart=async(req,res)=>{
    try {
const  {productId,qty}=req.body;
const userId=req.user._id;
if(!productId || !qty){
           return res.status(400).json({ message: "productId and qty required" });
}   
//Products: 
 const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
 // Check if item already in cart
        const existingItem = await Cart.findOne({ userId, productId });
        if (existingItem) {
            // Update quantity
            existingItem.qty += qty;
            await existingItem.save();
            return res.status(200).json({ message: "Cart updated", cartItem: existingItem });
        }
 // Add new item to cart:
 const cartItem = await Cart.create({
            userId,
            productId,
            title: product.title,
            price: product.price,
            qty
        });

        res.status(201).json({ message: "Added to cart", cartItem });
    } catch (error) {
        console.log("Error adding to cart: ", error);
        res.status(500).json({ message: "Error adding to cart", error });
    }
};

// PUT - Update cart item quantity
exports.updateCartItem = async (req, res) => {
    try {
        const id = req.params.id;
        const qty = req.body.qty;

        if (!qty) {
            return res.status(400).json({ message: "qty required" });
        }

        const updated = await Cart.findByIdAndUpdate(
            id,
            { qty },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.status(200).json({ message: "Cart updated", updated });

    }catch(error){
console.log("Error updating cart: ", error);
        res.status(500).json({ message: "Error updating cart", error });
    }
}


// DELETE - Remove item from cart
exports.deleteCartItem = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Cart.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.status(200).json({ message: "Removed from cart", deleted });
    } catch (error) {
        console.log("Error deleting cart item: ", error);
        res.status(500).json({ message: "Error deleting cart item", error });
    }
};