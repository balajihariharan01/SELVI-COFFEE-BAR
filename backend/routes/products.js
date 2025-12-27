const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleAvailability,
  getProductsByCategory,
  getAvailableProducts
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes (still require auth)
router.get('/', protect, getProducts);
router.get('/available', protect, getAvailableProducts);
router.get('/category/:category', protect, getProductsByCategory);
router.get('/:id', protect, getProduct);

// Admin only routes
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.patch('/:id/toggle', protect, adminOnly, toggleAvailability);

module.exports = router;
