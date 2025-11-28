
const express=require("express");
const router=express.Router();
const productController=require('./productController');
const { authMiddleware, roleMiddleware } = require("../../middleware/authMiddleware");


    // Public route: get all products
router.get("/all", productController.getProducts);

    //  Only Admin can perform tasks like:

router.post('/add',authMiddleware,roleMiddleware("admin"), productController.postProducts) //Add product
router.put('/update/:productId',authMiddleware,roleMiddleware("admin"),productController.updateProduct) //Update Product
router.delete("/delete/:productId", authMiddleware, roleMiddleware("admin"), productController.deleteProduct); //Delete Product

module.exports = router;


