const mongoose = require('mongoose');

const purchaseOrderSchema = mongoose.Schema(
    {
        supplier: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Supplier',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        orderItems: [
            {
                name: { type: String, required: true },
                qty: { type: Number, required: true },
                costPrice: { type: Number, required: true },
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    required: true,
                    ref: 'Product',
                },
            },
        ],
        totalAmount: {
            type: Number,
            required: true,
            default: 0.0,
        },
        status: {
            type: String,
            required: true,
            enum: ['Pending', 'Received', 'Cancelled'],
            default: 'Pending',
        },
        receivedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

const PurchaseOrder = mongoose.model('PurchaseOrder', purchaseOrderSchema);

module.exports = PurchaseOrder;
