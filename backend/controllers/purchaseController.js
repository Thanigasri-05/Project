const PurchaseOrder = require('../models/PurchaseOrder');
const Product = require('../models/Product');
const InventoryLog = require('../models/InventoryLog');

// @desc    Create new purchase order (Restock)
// @route   POST /api/purchases
// @access  Private/Manager
const addPurchaseOrder = async (req, res) => {
    const { supplier, orderItems, totalAmount } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error('No purchase items');
    } else {
        const purchaseOrder = new PurchaseOrder({
            supplier,
            user: req.user._id,
            orderItems,
            totalAmount,
            status: 'Received', // For simplicity in this step, we assume received
            receivedAt: Date.now(),
        });

        const createdPurchase = await purchaseOrder.save();

        // Update Stock & Logs
        for (const item of orderItems) {
            const product = await Product.findById(item.product);
            if (product) {
                const previousStock = product.quantity;
                product.quantity += item.qty;

                // Update status if it was out of stock
                if (product.quantity > product.lowStockThreshold) {
                    product.status = 'In Stock';
                } else if (product.quantity > 0) {
                    product.status = 'Low Stock';
                }

                await product.save();

                // Create Inventory Log
                const log = new InventoryLog({
                    product: product._id,
                    user: req.user._id,
                    changeAmount: item.qty,
                    reason: 'Restock',
                    previousStock,
                    newStock: product.quantity
                });
                await log.save();
            }
        }

        res.status(201).json(createdPurchase);
    }
};

// @desc    Get all purchase orders
// @route   GET /api/purchases
// @access  Private/Manager
const getPurchaseOrders = async (req, res) => {
    const purchases = await PurchaseOrder.find({})
        .populate('supplier', 'name')
        .populate('user', 'name')
        .sort({ createdAt: -1 });
    res.json(purchases);
};

module.exports = {
    addPurchaseOrder,
    getPurchaseOrders,
};
