const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  getProducts,
  getProductById,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

// 1. Configure Multer Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Make sure the 'uploads' folder exists in your backend root!
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});
const upload = multer({ storage: storage });

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only routes
router.get("/admin/all", protect, adminOnly, getAllProductsAdmin);

// 2. Add 'upload.single("image")' to the POST and PUT routes
router.post("/", protect, adminOnly, upload.single("image"), createProduct);
router.put("/:id", protect, adminOnly, upload.single("image"), updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;