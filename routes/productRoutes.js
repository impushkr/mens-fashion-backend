import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// get all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// get by category
router.get("/category/:cat", async (req, res) => {
  const products = await Product.find({ category: req.params.cat });
  res.json(products);
});

// search products
router.get("/search", async (req, res) => {

  const keyword = req.query.q;

  const products = await Product.find({

    title: {
      $regex: keyword,
      $options: "i"
    }

  });

  res.json({
    success: true,
    products
  });

});

// get single product
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

export default router;