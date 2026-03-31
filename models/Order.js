import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      productId: String,
      title: String,
      price: Number,
      quantity: Number,
      imageUrl: String
    }
  ],

  totalAmount: Number,

  address: String,

  status: {
    type: String,
    default: "Processing"
  },

  paymentMethod: {
    type: String,
    enum: ["razorpay", "cod"],
    required: true
  },

  razorpayPaymentId: String,
  razorpayOrderId: String

}, { timestamps: true });

export default mongoose.model("Order", orderSchema);