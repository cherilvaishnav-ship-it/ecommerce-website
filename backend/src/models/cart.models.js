import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: "",
  },
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  },
  sellerid: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "Free",
  },
  count: {
    type: Number,
    default: 1,
  },
});

export default mongoose.model("Cart", cartSchema);