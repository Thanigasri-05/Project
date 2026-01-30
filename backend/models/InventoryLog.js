const mongoose = require('mongoose');

const inventoryLogSchema = mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Product',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        changeAmount: {
            type: Number,
            required: true,
        },
        reason: {
            type: String,
            required: true,
            enum: ['Sale', 'Purchase', 'Manual Adjustment', 'Restock', 'Return'],
        },
        previousStock: {
            type: Number,
            required: true,
        },
        newStock: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const InventoryLog = mongoose.model('InventoryLog', inventoryLogSchema);

module.exports = InventoryLog;
