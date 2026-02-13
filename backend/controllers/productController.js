import asyncHandler from "express-async-handler";
import Product from "../models/Product.js";

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const keyword = req.query.keyword
        ? {
            name: {
                $regex: req.query.keyword,
                $options: "i",
            },
        }
        : {};

    const products = await Product.find({ ...keyword });
    res.json(products);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error("Product not found");
    }
});

// @desc    Get all medicines (for admin filtering)
// @route   GET /api/products/category/medicine
// @access  Private/Admin
const getMedicines = asyncHandler(async (req, res) => {
    const medicines = await Product.find({ category: "Medicine" }).sort({ createdAt: -1 });
    res.status(200).json({
        success: true,
        count: medicines.length,
        data: medicines,
    });
});

// @desc    Create a new medicine
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
    const { name, description, price, category, image, stock, prescriptionRequired } = req.body;

    // Validation
    if (!name || !description || !price || !category || !image) {
        res.status(400);
        throw new Error("Please provide all required fields");
    }

    const product = await Product.create({
        name,
        description,
        price,
        category,
        image,
        stock: stock || 0,
        prescriptionRequired: prescriptionRequired || false,
        rating: 0,
        numReviews: 0,
    });

    res.status(201).json({
        success: true,
        message: "Medicine added successfully",
        data: product,
    });
});

// @desc    Update a medicine
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
    let product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    // Update only provided fields
    const updateData = {};
    const allowedFields = ["name", "description", "price", "category", "image", "stock", "prescriptionRequired", "rating", "numReviews"];
    
    allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
            updateData[field] = req.body[field];
        }
    });

    product = await Product.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({
        success: true,
        message: "Medicine updated successfully",
        data: product,
    });
});

// @desc    Delete a medicine
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success: true,
        message: "Medicine deleted successfully",
    });
});

export { getProducts, getProductById, getMedicines, createProduct, updateProduct, deleteProduct };
