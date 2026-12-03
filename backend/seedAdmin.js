
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const createAdmin = async () => {
  try {
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD;

    if (password.length < 12) {
      throw new Error("Admin password must be at least 12 characters");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    let admin = await User.findOne({ email });

    if (admin) {
      admin.name = "Store Administrator";
      admin.password = hashedPassword;
      admin.role = "admin";
      await admin.save();
    } else {
      admin = await User.create({
        name: "Store Administrator",
        email,
        password: hashedPassword,
        role: "admin"
      });
    }

    console.log("Admin account created/updated successfully.");
    console.log("Admin email:", admin.email);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
