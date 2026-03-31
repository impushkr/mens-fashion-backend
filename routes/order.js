import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";
dotenv.config();
import { authMiddleware } from "../middleware/authMiddleware.js";
import Order from "../models/Order.js";

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order
router.post("/create", authMiddleware, async (req, res) => {
  const { amount } = req.body;

  try {
    const order = await razorpay.orders.create({
      amount, // in paise
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    });

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Razorpay order creation failed" });
  }
});

// Save order after payment
router.post("/place", authMiddleware, async (req, res) => {
  const { items, totalAmount, address, paymentMethod, razorpayPaymentId, razorpayOrderId } = req.body;

  try {
    // Determine status based on payment method
    let status = "Processing";
    if (paymentMethod === "razorpay") {
      status = "Paid";
    } else if (paymentMethod === "cod") {
      status = "Pending";
    }

    // Map items to use discounted price
    const orderItems = items.map(item => ({
      productId: item._id || item.id,
      title: item.title,
      price: item.discountedPrice, // Save discounted price
      quantity: item.quantity,
      imageUrl: item.imageUrl
    }));

    const order = new Order({
      userId: req.userId,
      items: orderItems,
      totalAmount,
      address,
      paymentMethod,
      razorpayPaymentId: paymentMethod === "razorpay" ? razorpayPaymentId : undefined,
      razorpayOrderId: paymentMethod === "razorpay" ? razorpayOrderId : undefined,
      status,
    });

    await order.save();
    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.log("Order placement error:", err);
    res.status(500).json({ message: "Saving order failed", error: err.message });
  }
});

// Get logged-in user's orders
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Fetching orders failed" });
  }
});

// Get user's orders
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userOrders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(userOrders);
  } catch (err) {
    console.log("Error fetching orders:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

export default router;