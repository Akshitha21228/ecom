
// const Product = require("../models/Product");

// // Public: Get all active products
// exports.getProducts = async (req, res) => {
//   try {
//     const { search, category } = req.query;

//     const filter = { isActive: true };

//     if (search) {
//       filter.name = { $regex: search, $options: "i" };
//     }

//     if (category) {
//       filter.category = category;
//     }

//     const products = await Product.find(filter).sort({ createdAt: -1 });

//     res.json({
//       count: products.length,
//       products
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch products" });
//   }
// };

// // Public: Get one active product
// exports.getProductById = async (req, res) => {
//   try {
//     const product = await Product.findOne({
//       _id: req.params.id,
//       isActive: true
//     });

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.json(product);
//   } catch (error) {
//     res.status(400).json({ message: "Invalid product ID" });
//   }
// };

// // Admin: Get all products, including inactive
// exports.getAllProductsAdmin = async (req, res) => {
//   try {
//     const products = await Product.find().sort({ createdAt: -1 });
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch products" });
//   }
// };

// // Admin: Add product
// exports.createProduct = async (req, res) => {
//   try {
//     const { name, description, price, category, image, stock } = req.body;

//     if (
//       !name?.trim() ||
//       !description?.trim() ||
//       !category?.trim() ||
//       price === undefined ||
//       price === "" ||
//       !Number.isFinite(Number(price)) ||
//       Number(price) < 0 ||
//       stock === undefined ||
//       stock === "" ||
//       !Number.isInteger(Number(stock)) ||
//       Number(stock) < 0
//     ) {
//       return res.status(400).json({
//         message: "Enter valid product details, price and stock"
//       });
//     }

//     const product = await Product.create({
//       name: name.trim(),
//       description: description.trim(),
//       price: Number(price),
//       category: category.trim(),
//       image: image || "",
//       stock: Number(stock)
//     });

//     res.status(201).json({
//       message: "Product created successfully",
//       product
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to create product" });
//   }
// };

// // Admin: Update product
// exports.updateProduct = async (req, res) => {
//   try {
//     const updates = {};
//     const allowedFields = [
//       "name",
//       "description",
//       "price",
//       "category",
//       "image",
//       "stock",
//       "isActive"
//     ];

//     for (const field of allowedFields) {
//       if (req.body[field] !== undefined) {
//         updates[field] = req.body[field];
//       }
//     }

//     if (updates.name !== undefined && !String(updates.name).trim()) {
//       return res.status(400).json({ message: "Product name is required" });
//     }

//     if (
//       updates.price !== undefined &&
//       (!Number.isFinite(Number(updates.price)) || Number(updates.price) < 0)
//     ) {
//       return res.status(400).json({ message: "Invalid price" });
//     }

//     if (
//       updates.stock !== undefined &&
//       (!Number.isInteger(Number(updates.stock)) || Number(updates.stock) < 0)
//     ) {
//       return res.status(400).json({ message: "Invalid stock" });
//     }

//     if (updates.isActive !== undefined && typeof updates.isActive !== "boolean") {
//       return res.status(400).json({ message: "Invalid product status" });
//     }

//     if (updates.price !== undefined) updates.price = Number(updates.price);
//     if (updates.stock !== undefined) updates.stock = Number(updates.stock);

//     const product = await Product.findByIdAndUpdate(
//       req.params.id,
//       updates,
//       { new: true, runValidators: true }
//     );

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.json({
//       message: "Product updated successfully",
//       product
//     });
//   } catch (error) {
//     res.status(400).json({ message: "Failed to update product" });
//   }
// };

// // Admin: Delete product
// exports.deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findByIdAndDelete(req.params.id);

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.json({ message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(400).json({ message: "Invalid product ID" });
//   }
// };

const Product = require("../models/Product");

// Public: Get all active products
exports.getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = { isActive: true };

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }
    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.json({
      count: products.length,
      products
    });
  } catch (error) {
    console.error("Get Products Error:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// Public: Get one active product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Invalid product ID" });
  }
};

// Admin: Get all products, including inactive
exports.getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// Admin: Add product (Updated for Multer File Upload)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;

    // 1. Check if the image file was uploaded by Multer
    if (!req.file) {
      return res.status(400).json({ message: "Product image is required" });
    }

    // 2. Validate text fields
    if (
      !name?.trim() ||
      !description?.trim() ||
      !category?.trim() ||
      price === undefined ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      stock === undefined ||
      stock === "" ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        message: "Enter valid product details, price and stock"
      });
    }

    // 3. Create the product using the uploaded file path
    const product = await Product.create({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      category: category.trim(),
      image: `/uploads/${req.file.filename}`, // <-- Multer file path
      stock: Number(stock)
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    console.error("Create Product Error:", error);
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};

// Admin: Update product (Updated for Multer File Upload)
exports.updateProduct = async (req, res) => {
  try {
    const updates = {};
    const allowedFields = [
      "name",
      "description",
      "price",
      "category",
      "stock",
      "isActive"
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // If a new file was uploaded, update the image path
    if (req.file) {
      updates.image = `/uploads/${req.file.filename}`;
    }

    // Validations
    if (updates.name !== undefined && !String(updates.name).trim()) {
      return res.status(400).json({ message: "Product name is required" });
    }

    if (
      updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) || Number(updates.price) < 0)
    ) {
      return res.status(400).json({ message: "Invalid price" });
    }

    if (
      updates.stock !== undefined &&
      (!Number.isInteger(Number(updates.stock)) || Number(updates.stock) < 0)
    ) {
      return res.status(400).json({ message: "Invalid stock" });
    }

    if (updates.isActive !== undefined && typeof updates.isActive !== "boolean") {
      return res.status(400).json({ message: "Invalid product status" });
    }

    // Format numbers
    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.stock !== undefined) updates.stock = Number(updates.stock);

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.error("Update Product Error:", error);
    res.status(400).json({ message: "Failed to update product", error: error.message });
  }
};

// Admin: Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid product ID" });
  }
};
