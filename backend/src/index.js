import express from "express";
import connectDB from "./db/index.js";
import dotenv from "dotenv";
import cors from "cors";
import userLogRouter from "./routes/userlog.routes.js";
import productRoute from "./routes/product.routes.js";
import orderRoute from "./routes/order.routes.js";
import cartRoute from "./routes/cart.routes.js";

dotenv.config();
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

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});