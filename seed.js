import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import { products } from "./data/products.js";

dotenv.config();

const MONGO_URL = process.env.MONGO_URI;

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected");

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("Data inserted ✅");
    process.exit();
  } catch (err) {
    console.log(err);
  }
};

seedData();