import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  id: String,
  sku: String,
  title: String,
  subTitle: String,

  price: Number,
  discountedPrice: Number,
  discount: Number,

  imageUrl: String,
  category: String,

  // multiple images
  plp_pdp_bridge: {
    images: [
      {
        id: Number,
        url: String,
      },
    ],
  },

  //sizes
  sizeVariation: [
    {
      title: String,
      id: String,
    },
  ],

  //tags
  tag: [
    {
      title: String,
    },
  ],
});

export default mongoose.model("Product", productSchema);