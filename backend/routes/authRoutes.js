const express = require('express');
const router = express.Router();
const {
    authUser,
    registerUser,
    getUserProfile,
    getUsers,
    deleteUser,
    createUser,
} = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.get('/profile', protect, getUserProfile);
router.route('/users')
    .get(protect, admin, getUsers)
    .post(protect, admin, createUser);
router.delete('/users/:id', protect, admin, deleteUser);

module.exports = router;
