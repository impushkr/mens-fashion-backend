import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/auth.js";
import cartRoutes from "./routes/cart.js"
import wishlistRoutes from "./routes/wishlist.js";
import orderRoutes from "./routes/order.js";
import dotenv from "dotenv";
dotenv.config(); 

const app=express();

app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);

//test route
app.get("/",(req,res)=>{
    res.send("API is running..");
});

//MongoDB connect 
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.log(err));

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
});