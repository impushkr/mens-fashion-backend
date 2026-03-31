import express from "express";
import Cart from "../models/Cart.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();


// GET CART
router.get("/", authMiddleware, async (req, res) => {

  let cart = await Cart.findOne({ userId: req.userId })
    .populate("products.productId");

  if (!cart) {
    return res.json({ products: [] });
  }

  res.json(cart);

});


// ADD TO CART
router.post("/add", authMiddleware, async (req, res) => {

  const { productId } = req.body;

  let cart = await Cart.findOne({ userId: req.userId });

  if (!cart) {
    cart = new Cart({
      userId: req.userId,
      products: []
    });
  }

  const existing = cart.products.find(
    p => p.productId.toString() === productId
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.products.push({
      productId
    });
  }

  await cart.save();

  cart = await Cart.findOne({ userId: req.userId })
    .populate("products.productId");

  res.json(cart);

});


// REMOVE ITEM
router.post("/remove", authMiddleware, async (req, res) => {

  const { productId } = req.body;

  let cart = await Cart.findOne({ userId: req.userId });

  cart.products = cart.products.filter(
    p => p.productId.toString() !== productId
  );

  await cart.save();

  cart = await Cart.findOne({ userId: req.userId })
    .populate("products.productId");

  res.json(cart);

});

router.post("/reduce", authMiddleware, async (req, res) => {

  const { productId } = req.body;

  let cart = await Cart.findOne({ userId: req.userId });

  if (!cart) {
    return res.json({ products: [] });
  }

  const existing = cart.products.find(
    p => p.productId.toString() === productId
  );

  if (existing) {

    if (existing.quantity > 1) {
      existing.quantity -= 1;
    } else {

      cart.products = cart.products.filter(
        p => p.productId.toString() !== productId
      );

    }
  }

  await cart.save();

  cart = await Cart.findOne({ userId: req.userId })
    .populate("products.productId");

  res.json(cart);

});


export default router;