const Supplier = require('../models/Supplier');

// @desc    Get all suppliers
// @route   GET /api/suppliers
// @access  Private/Manager
const getSuppliers = async (req, res) => {
    const suppliers = await Supplier.find({});
    res.json(suppliers);
};

// @desc    Create a supplier
// @route   POST /api/suppliers
// @access  Private/Admin
const createSupplier = async (req, res) => {
    const { name, contactPerson, email, phone, address, category } = req.body;

    const supplier = new Supplier({
        name,
        contactPerson,
        email,
        phone,
        address,
        category,
    });

    const createdSupplier = await supplier.save();
    res.status(201).json(createdSupplier);
};

module.exports = {
    getSuppliers,
    createSupplier,
};
