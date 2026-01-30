const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    deleteProduct,
    createProduct,
    updateProduct,
    createProductReview,
} = require('../controllers/productController');
const { protect, admin, manager } = require('../middleware/authMiddleware');

router.route('/')
    .get(getProducts)
    .post(protect, manager, createProduct); // Manager can create



router.route('/:id')
    .get(getProductById)
    .delete(protect, admin, deleteProduct) // Only Admin can delete
    .put(protect, manager, updateProduct); // Manager can update

router.route('/:id/reviews').post(protect, createProductReview);

module.exports = router;
