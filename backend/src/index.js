import express from "express";
import connectDB from "./db/index.js";
import dotenv from "dotenv";
import userLogRouter from "./routes/userlog.route.js";
import userRoute from "./routes/userlog.route.js";
import productRoute from "./routes/product.route.js";
import orderRoute from "./routes/order.route.js";
import cors from "cors";
import cartRoute from "./routes/cart.route.js";

dotenv.config(); // .env sabse pehle load karo
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/userlogs", userLogRouter);
app.use("/api/products", productRoute);
app.use("/api/orders", orderRoute);
app.use("/api/carts", cartRoute);

app.get("/", (req, res) => {
    res.json({ success: true, message: "E-commerce API is running" });
});
app.use("/api/users", userRoute);

const PORT = 5000;
connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});