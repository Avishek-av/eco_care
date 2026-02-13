import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Product description is required"],
        },
        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: 0,
        },
        category: {
            type: String,
            required: [true, "Product category is required"],
            enum: ["Medicine", "Supplement", "Equipment", "Personal Care"],
        },
        image: {
            type: String,
            required: [true, "Product image URL is required"],
        },
        stock: {
            type: Number,
            required: [true, "Product stock is required"],
            min: 0,
            default: 0,
        },
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        prescriptionRequired: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
