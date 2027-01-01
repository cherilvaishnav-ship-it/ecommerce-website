import mongoose from "mongoose";
import Cart from "../models/cart.models.js";

export const getCarts = async (req, res) => {
    const carts = await Cart.find().sort({ _id: -1 });
    return res.status(200).json({ success: true, count: carts.length, carts });
};

export const getCartById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid cart id" });
    }

    const cart = await Cart.findById(id);
    if (!cart) {
        return res.status(404).json({ success: false, message: "Cart not found" });
    }

    return res.status(200).json({ success: true, cart });
};

export const getCartByUserId = async (req, res) => {
    // Accept both /user/:id and /user?id route formats.
    const userId = req.params.userId ?? req.query.userId;
    if (!userId) {
        return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const carts = await Cart.find({ userId }).sort({ _id: -1 });
    if (carts.length === 0) {
        return res.status(404).json({ success: false, message: "Cart not found for the given user ID", count: 0 });
    }

    return res.status(200).json({ success: true, count: carts.length, carts });
};

export const createCart = async (req, res) => {
    const { userId, name, quantity, price, sellerid, image, size, count } = req.body ?? {};
    const cart = await Cart.create({ userId, name, quantity, price, sellerid, image, size, count });

    return res.status(201).json({
        success: true,
        message: "Cart created successfully",
        cart,
    });
};