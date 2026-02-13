import asyncHandler from "express-async-handler";
import Order from "../models/Order.js";

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error("No order items");
        return;
    } else {
        // Create order with Cash On Delivery as the only option
        const order = new Order({
            orderItems,
            user: req.user._id,
            shippingAddress,
            paymentMethod: "Cash on Delivery",
            itemsPrice,
            shippingPrice,
            totalPrice,
            isPaid: false,
            isDelivered: false,
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/my
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate(
        "user",
        "name email"
    );

    if (order) {
        // Only allow admin or the user who made the order to see it
        if (
            req.user.role === 'admin' ||
            order.user._id.toString() === req.user._id.toString()
        ) {
            res.json(order);
        } else {
            res.status(401);
            throw new Error("Not authorized to view this order");
        }
    } else {
        res.status(404);
        throw new Error("Order not found");
    }
});

export { addOrderItems, getMyOrders, getOrderById };
