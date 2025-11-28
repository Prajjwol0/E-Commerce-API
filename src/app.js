const express =require('express')
const app=express()
const cors=require('cors')

// Routes
const userRoutes=require('./modules/user/userRoutes')
const productRoutes=require('./modules/product/productRoutes')
const cartRoutes = require('./modules/cart/cartRoutes');
const orderRoutes=require('./modules/order/orderRoutes')
// Middleware
app.use(cors())
app.use(express.json())


// Routes:

// User Route:
app.use('/api/user',userRoutes);
app.use('/api/product',productRoutes)
app.use('/api/cart',cartRoutes)
app.use('/api/order', orderRoutes);

app.get("/test", (req, res) => {
  res.send("Server works!");
});
module.exports=app