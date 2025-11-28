const Product = require("./productModel");

// Post all Products:
exports.postProducts = async (req, res) => {
  try {
    const { title, price, description, stock } = req.body;
    if (!title || !price || !description || !stock) {
      return res
        .status(400)
        .json({ message: "title,price,description and stock required" });
    }

    const postProduct = await Product.create({
      title,
      price,
      description,
      stock,
    });
    res.status(200).json({ message: "Product posted: ", postProduct });
  } catch (error) {
    console.log("Error Posting products: ", error);
    res.status(500).json({ message: "Error posting products: ", error });
  }
};

// Fetch all Products:
exports.getProducts = async (req, res) => {
  try {
    const allProducts = await Product.find();
    res.status(200).json({ message: "All Products: ", allProducts });
  } catch (error) {
    console.log("Error fetching products: ", error);
    res.status(500).json({ message: "Error fetching products: ", error });
  }
};

// Update Product:

exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.productId;
    if (!productId)
      return res.status(400).json({ message: "Invalid Product ID" });
    const { title, price, description, stock } = req.body;
    if (!title || !price || !description || !stock) {
      return res
        .status(400)
        .json({ message: "title,price,description and stock required" });
    }
    const updated = await Product.findByIdAndUpdate(
      productId,
      {
        title,
        price,
        description,
        stock,
      },
      {
        new: true,
      }
    );
    res.status(200).json({ message: "Product updated: ", updated });
  } catch (error) {
    console.log("Error updating products: ", error);
    res.status(500).json({ message: "Error updating products: ", error });
  }
};

// Delete product:
exports.deleteProduct = async (req, res) => {
  try {
    const productId = req.params.productId;
    if (!productId)
      return res.status(400).json({ message: "Invalid Product ID" });

    const deleted = await Product.findByIdAndDelete(productId);
    res.status(200).json({ message: "Product deleted: ", deleted });
  } catch (error) {
    console.log("Error deleting products: ", error);
    res.status(500).json({ message: "Error deleting products: ", error });
  }
};
