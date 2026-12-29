export const getOrders = async (req, res) => {
    const orders = await Order.find().sort({ _id: -1 });
    return res.status(200).json({ success: true, count: orders.length, orders });
};

export const getOrderById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid order id" });
    }

    const order = await Order.findById(id);
    if (!order) {
        return res.status(404).json({ success: false, message: "Order not found" });
    }

    return res.status(200).json({ success: true, order });
};

export const createOrder = async (req, res) => {
    const { name, quantity, price, sellerid, image, size, count } = req.body ?? {};
    const order = await Order.create({ name, quantity, price, sellerid, image, size, count });

    return res.status(201).json({
        success: true,
        message: "Order created successfully",
        order,
    });
};