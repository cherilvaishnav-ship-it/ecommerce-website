import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  sellerid: {
    type: String,
    required: true,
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

export default mongoose.model("Order", orderSchema);