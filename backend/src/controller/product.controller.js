import mongoose from "mongoose";
import Product from "../models/product.models.js";

export const getProducts = async (req, res) => {
    const products = await Product.find().sort({ _id: -1 });
    return res.status(200).json({ success: true, count: products.length, products });
};

export const getProductById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const product = await Product.findById(id);
    if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, product });
};

export const createProduct = async (req, res) => {
    const { name, quantity, price, sellerid, image, size } = req.body ?? {};
    const product = await Product.create({ name, quantity, price, sellerid, image, size });

    return res.status(201).json({
        success: true,
        message: "Product created successfully",
        product,
    });
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const { name, quantity, price, sellerid, image, size } = req.body ?? {};
    const updates = { name, quantity, price, sellerid, image, size };
    Object.keys(updates).forEach((key) => updates[key] === undefined && delete updates[key]);

    const product = await Product.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
    });
    if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, message: "Product updated successfully", product });
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }

    return res.status(200).json({ success: true, message: "Product deleted successfully" });
};