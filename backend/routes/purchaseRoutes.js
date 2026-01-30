const express = require('express');
const router = express.Router();
const { addPurchaseOrder, getPurchaseOrders } = require('../controllers/purchaseController');
const { protect, manager } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, manager, getPurchaseOrders)
    .post(protect, manager, addPurchaseOrder);

module.exports = router;
