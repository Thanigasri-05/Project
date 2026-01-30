const Order = require('../models/Order');
const Product = require('../models/Product');
const PurchaseOrder = require('../models/PurchaseOrder');

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private/Manager
const getDashboardStats = async (req, res) => {
    // 1. Total Sales & Orders
    const orders = await Order.find({});
    const totalSales = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const orderCount = orders.length;

    // 2. Profit Calculation
    // We'll calculate profit based on (Sale Price - Cost Price) for all order items
    let totalProfit = 0;
    for (const order of orders) {
        for (const item of order.orderItems) {
            const product = await Product.findById(item._id || item.product);
            if (product && product.costPrice) {
                totalProfit += (item.price - product.costPrice) * item.qty;
            }
        }
    }

    // 3. Best Selling Products
    // Agreggation in memory for now, can be optimized
    const productSales = {};
    orders.forEach(order => {
        order.orderItems.forEach(item => {
            const id = item._id || item.product;
            productSales[id] = (productSales[id] || 0) + item.qty;
        });
    });

    const bestSellers = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const bestSellerDetails = await Promise.all(
        bestSellers.map(async ([id, qty]) => {
            const product = await Product.findById(id).select('name category imageUrl');
            return { ...product?._doc, salesCount: qty };
        })
    );

    // 4. Dead Stock Detection (Products with 0 sales in the last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Find products sold recently
    const recentOrders = await Order.find({ createdAt: { $gt: thirtyDaysAgo } });
    const soldProductIds = new Set();
    recentOrders.forEach(order => order.orderItems.forEach(item => soldProductIds.add((item._id || item.product).toString())));

    const deadStock = await Product.find({
        _id: { $nin: Array.from(soldProductIds) },
        quantity: { $gt: 0 }
    }).limit(10);

    // 5. AI Features: Demand Prediction (Simple Average-based Trend)
    // We'll calculate average daily sales and project for the next 30 days
    const totalDays = 30; // Lookback period
    const predictionResults = {};
    orders.filter(o => o.createdAt > thirtyDaysAgo).forEach(order => {
        order.orderItems.forEach(item => {
            const id = (item._id || item.product).toString();
            predictionResults[id] = (predictionResults[id] || 0) + item.qty;
        });
    });

    const predictions = await Promise.all(
        Object.entries(predictionResults).map(async ([id, totalSold]) => {
            const avgDailySales = totalSold / 30;
            const predictedNextMonth = Math.ceil(avgDailySales * 30 * 1.1); // Adding 10% growth buffer
            const product = await Product.findById(id).select('name');
            return {
                id,
                name: product?.name,
                currentStock: (await Product.findById(id))?.quantity,
                predictedDemand: predictedNextMonth,
                recommendation: (await Product.findById(id))?.quantity < predictedNextMonth ? 'RESTOCK_REQUIRED' : 'STOCKED'
            };
        })
    );

    // 6. AI Features: Dynamic Pricing (Suggestions)
    const pricingSuggestions = await Promise.all(
        await Product.find({ quantity: { $gt: 0 } }).limit(10).then(prods => prods.map(async p => {
            let suggestion = 'STABLE';
            let recommendedPrice = p.price;

            const soldCount = predictionResults[p._id.toString()] || 0;
            if (soldCount > 20) { // High demand
                suggestion = 'DEMAND_HIGH_SURGE';
                recommendedPrice = p.price * 1.05; // 5% increase
            } else if (soldCount < 2 && p.quantity > 50) { // Overstocked/Dead stock
                suggestion = 'OVERSTOCKED_DISCOUNT';
                recommendedPrice = p.price * 0.90; // 10% discount
            }

            return {
                id: p._id,
                name: p.name,
                currentPrice: p.price,
                recommendedPrice: Number(recommendedPrice.toFixed(2)),
                reason: suggestion
            };
        }))
    );

    res.json({
        totalSales,
        totalProfit: Number(totalProfit.toFixed(2)),
        orderCount,
        bestSellerDetails,
        deadStockCount: deadStock.length,
        deadStock,
        predictions,
        pricingSuggestions
    });
};

module.exports = {
    getDashboardStats,
};
