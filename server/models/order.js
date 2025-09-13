const mongoose = require("mongoose");

const nameRegex = /^[A-Za-z\s]+$/;

const orderSchema = new mongoose.Schema(
    {
        customer_name: {
            type: String,
            required: [true, "Customer name is required"],
            trim: true,
            minlength: [3, "Customer name must be at least 3 characters long"],
            validate: {
                validator: (v) => nameRegex.test(v),
                message: "Customer name can only contain letters and spaces"
            }
        },
        product_name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            minlength: [2, "Product name must be at least 2 characters long"]
        },
        status: {
            type: String,
            enum: ["pending", "shipped", "delivered"],
            default: "pending"
        }
    },
    { timestamps: true }
);
module.exports = mongoose.model("Order", orderSchema);
