import express from "express";
import {
  getCarts,
  getCartById,
  getCartByUserId,
  createCart,
} from "../controller/cart.controller.js";

const cartRoute = express.Router();

cartRoute.get("/", getCarts);
cartRoute.get("/user/:userId", getCartByUserId);
cartRoute.get("/:id", getCartById);
cartRoute.post("/", createCart);

export default cartRoute;