import express from "express";
import Wishlist from "../models/Wishlist.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();


// GET WISHLIST
router.get("/", authMiddleware, async (req, res) => {

  let wishlist = await Wishlist.findOne({ userId: req.userId })
    .populate("products.productId");

  if (!wishlist) {
    return res.json({ products: [] });
  }

  res.json(wishlist);

});


// ADD TO WISHLIST
router.post("/add", authMiddleware, async (req, res) => {

  const { productId } = req.body;

  let wishlist = await Wishlist.findOne({ userId: req.userId });

  if (!wishlist) {
    wishlist = new Wishlist({
      userId: req.userId,
      products: [],
    });
  }

  const existing = wishlist.products.find(
    p => p.productId.toString() === productId
  );

  if (!existing) {
    wishlist.products.push({ productId });
  }

  await wishlist.save();

  wishlist = await Wishlist.findOne({ userId: req.userId })
    .populate("products.productId");

  res.json(wishlist);

});


// REMOVE FROM WISHLIST
router.post("/remove", authMiddleware, async (req, res) => {

  const { productId } = req.body;

  let wishlist = await Wishlist.findOne({ userId: req.userId });

  wishlist.products = wishlist.products.filter(
    p => p.productId.toString() !== productId
  );

  await wishlist.save();

  wishlist = await Wishlist.findOne({ userId: req.userId })
    .populate("products.productId");

  res.json(wishlist);

});

export default router;