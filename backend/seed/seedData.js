import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

dotenv.config();
connectDB();

const products = [
  {
    name: "Wireless Headphones",
    description: "Over-ear Bluetooth headphones with noise cancellation and 30-hour battery life.",
    price: 59.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    countInStock: 25,
  },
  {
    name: "Smart Watch",
    description: "Fitness tracker smartwatch with heart-rate monitor and GPS.",
    price: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    countInStock: 15,
  },
  {
    name: "Running Shoes",
    description: "Lightweight breathable running shoes for everyday training.",
    price: 45.5,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    countInStock: 40,
  },
  {
    name: "Leather Backpack",
    description: "Durable leather backpack with laptop compartment, perfect for work or travel.",
    price: 72.0,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    countInStock: 20,
  },
  {
    name: "Coffee Maker",
    description: "12-cup programmable coffee maker with auto shut-off.",
    price: 34.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
    countInStock: 30,
  },
  {
    name: "Non-stick Cookware Set",
    description: "10-piece non-stick cookware set, dishwasher safe.",
    price: 99.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1584990347449-a5d9f800a783?w=500",
    countInStock: 12,
  },
  {
    name: "Yoga Mat",
    description: "Extra thick non-slip yoga mat with carrying strap.",
    price: 19.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500",
    countInStock: 50,
  },
  {
    name: "Adjustable Dumbbell Set",
    description: "Pair of adjustable dumbbells, 5-25 lbs each, space-saving design.",
    price: 129.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=500",
    countInStock: 10,
  },
];

const seed = async () => {
  try {
    await Product.deleteMany();

    let admin = await User.findOne({ email: "admin@example.com" });
    if (!admin) {
      admin = await User.create({
        name: "Admin User",
        email: "admin@example.com",
        password: "admin123",
        role: "admin",
      });
      console.log("Admin created: admin@example.com / admin123");
    }

    const withCreator = products.map((p) => ({ ...p, createdBy: admin._id }));
    await Product.insertMany(withCreator);

    console.log("Sample products seeded successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
