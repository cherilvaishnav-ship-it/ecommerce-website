import express from "express";
import { getOrders, getOrderById, createOrder } from "../controller/order.controller.js";

const orderRoute = express.Router();

orderRoute.get("/", getOrders);
orderRoute.get("/:id", getOrderById);
orderRoute.post("/", createOrder);

export default orderRoute;