const Bill = require('../models/Bill');
const Product = require('../models/Product');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);

    // Today's stats
    const todayBills = await Bill.find({
      createdAt: { $gte: startOfDay, $lte: endOfDay },
      paymentStatus: 'Paid'
    });

    const todaySales = todayBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
    const todayBillCount = todayBills.length;

    // This month's stats
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);

    const monthBills = await Bill.find({
      createdAt: { $gte: startOfMonth, $lte: endOfMonth },
      paymentStatus: 'Paid'
    });

    const monthSales = monthBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
    const monthBillCount = monthBills.length;

    // Best selling items (this month)
    const bestSellers = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfMonth, $lte: endOfMonth },
          paymentStatus: 'Paid'
        }
      },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.total' }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 5 }
    ]);

    // Payment method breakdown (today)
    const paymentBreakdown = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfDay, $lte: endOfDay },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          total: { $sum: '$totalAmount' }
        }
      }
    ]);

    // Product counts
    const totalProducts = await Product.countDocuments();
    const availableProducts = await Product.countDocuments({ isAvailable: true });

    // Recent bills
    const recentBills = await Bill.find({ paymentStatus: 'Paid' })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('billNumber totalAmount paymentMethod createdAt');

    res.status(200).json({
      success: true,
      data: {
        today: {
          sales: todaySales,
          billCount: todayBillCount,
          avgBillValue: todayBillCount > 0 ? Math.round(todaySales / todayBillCount) : 0
        },
        month: {
          sales: monthSales,
          billCount: monthBillCount,
          avgBillValue: monthBillCount > 0 ? Math.round(monthSales / monthBillCount) : 0
        },
        products: {
          total: totalProducts,
          available: availableProducts
        },
        bestSellers,
        paymentBreakdown,
        recentBills
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get sales report
// @route   GET /api/dashboard/report
// @access  Private
exports.getSalesReport = async (req, res) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;

    let start, end;

    if (startDate && endDate) {
      start = new Date(startDate);
      end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
    } else {
      // Default to last 30 days
      end = new Date();
      start = new Date();
      start.setDate(start.getDate() - 30);
    }

    let groupFormat;
    switch (groupBy) {
      case 'month':
        groupFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
        break;
      case 'week':
        groupFormat = { $dateToString: { format: '%Y-W%V', date: '$createdAt' } };
        break;
      default:
        groupFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    }

    const report = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: groupFormat,
          totalSales: { $sum: '$totalAmount' },
          billCount: { $sum: 1 },
          avgBillValue: { $avg: '$totalAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Summary
    const summary = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: null,
          totalSales: { $sum: '$totalAmount' },
          totalBills: { $sum: 1 },
          avgBillValue: { $avg: '$totalAmount' },
          maxBill: { $max: '$totalAmount' },
          minBill: { $min: '$totalAmount' }
        }
      }
    ]);

    // Category-wise breakdown
    const categoryBreakdown = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end },
          paymentStatus: 'Paid'
        }
      },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'productInfo'
        }
      },
      { $unwind: { path: '$productInfo', preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: '$productInfo.category',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.total' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        report,
        summary: summary[0] || {
          totalSales: 0,
          totalBills: 0,
          avgBillValue: 0,
          maxBill: 0,
          minBill: 0
        },
        categoryBreakdown,
        dateRange: { start, end }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get hourly sales (for today)
// @route   GET /api/dashboard/hourly
// @access  Private
exports.getHourlySales = async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);

    const hourlySales = await Bill.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfDay, $lte: endOfDay },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: { $hour: '$createdAt' },
          totalSales: { $sum: '$totalAmount' },
          billCount: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: hourlySales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
