const express = require('express');
const router = express.Router();
const {
  createBill,
  getBills,
  getBill,
  getBillByNumber,
  deleteBill,
  getTodayBills,
  updateBillStatus
} = require('../controllers/billController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, createBill);
router.get('/', protect, getBills);
router.get('/today', protect, getTodayBills);
router.get('/number/:billNumber', protect, getBillByNumber);
router.get('/:id', protect, getBill);
router.delete('/:id', protect, adminOnly, deleteBill);
router.patch('/:id/status', protect, adminOnly, updateBillStatus);

module.exports = router;
