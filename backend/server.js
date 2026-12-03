

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// app.use(cors({
//   origin: process.env.CLIENT_URL || "http://localhost:5173"
// }));

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "E-commerce API is running"
//   });
// });

// const startServer = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB connected successfully");

//     const PORT = process.env.PORT || 5000;

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Startup error:", error.message);
//     process.exit(1);
//   }
// };

// startServer();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();
// const productRoutes = require("./routes/productRoutes");
// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors({
//   origin: process.env.CLIENT_URL || "http://localhost:5173"
// }));

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "E-commerce API is running"
//   });
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/products", productRoutes);
// const startServer = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB connected successfully");

//     const PORT = process.env.PORT || 5000;

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Startup error:", error.message);
//     process.exit(1);
//   }
// };

// startServer();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const path = require("path"); // ADDED: Needed for serving images
// require("dotenv").config();

// const productRoutes = require("./routes/productRoutes");
// const authRoutes = require("./routes/authRoutes");
// const orderRoutes = require("./routes/orderRoutes"); // ADDED: For checkout

// const app = express();

// app.use(cors({
//   origin: process.env.CLIENT_URL || "http://localhost:5173"
// }));

// app.use(express.json());

// // ADDED: This line makes the uploaded images accessible via URL
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "E-commerce API is running"
//   });
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes); // ADDED: Mount order routes

// const startServer = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB connected successfully");

//     const PORT = process.env.PORT || 5000;

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Startup error:", error.message);
//     process.exit(1);
//   }
// };

// startServer();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path"); // ADDED: Needed for serving images
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes"); // ADDED: For checkout

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174"
  ],
  credentials: true
}));

app.use(express.json());

// ADDED: This line makes the uploaded images accessible via URL
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "E-commerce API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes); // ADDED: Mount order routes

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup error:", error.message);
    process.exit(1);
  }
};

startServer();
