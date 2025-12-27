import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiTrendingUp,
  FiDollarSign,
  FiCalendar,
  FiBarChart2,
  FiPieChart,
  FiDownload,
} from 'react-icons/fi';
import { dashboardAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const Reports = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });
  const [groupBy, setGroupBy] = useState('day');

  useEffect(() => {
    fetchReport();
  }, [dateRange, groupBy]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getReport({
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
        groupBy,
      });
      setReportData(response.data.data);
    } catch (error) {
      toast.error('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount || 0);
  };

  const setPresetRange = (days) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    setDateRange({
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0],
    });
  };

  // Get max sales for bar chart scaling
  const maxSales = reportData?.report?.reduce(
    (max, item) => Math.max(max, item.totalSales),
    0
  ) || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-coffee-900">
            Reports
          </h1>
          <p className="text-coffee-500">Sales analytics and insights</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 items-end">
          {/* Date Range */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div>
              <label className="label">From Date</label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="label">To Date</label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                className="input"
              />
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPresetRange(7)}
            >
              7 Days
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPresetRange(30)}
            >
              30 Days
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPresetRange(90)}
            >
              90 Days
            </Button>
          </div>

          {/* Group By */}
          <div>
            <label className="label">Group By</label>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value)}
              className="input"
            >
              <option value="day">Daily</option>
              <option value="week">Weekly</option>
              <option value="month">Monthly</option>
            </select>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <FiDollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-green-100 text-sm">Total Sales</p>
                    <p className="text-2xl font-bold">
                      {formatCurrency(reportData?.summary?.totalSales)}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <FiBarChart2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Total Bills</p>
                    <p className="text-2xl font-bold">
                      {reportData?.summary?.totalBills || 0}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <FiTrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-purple-100 text-sm">Avg Bill Value</p>
                    <p className="text-2xl font-bold">
                      {formatCurrency(reportData?.summary?.avgBillValue)}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <FiPieChart className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-orange-100 text-sm">Max Bill</p>
                    <p className="text-2xl font-bold">
                      {formatCurrency(reportData?.summary?.maxBill)}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sales Chart */}
          <Card>
            <h2 className="text-lg font-semibold text-coffee-900 mb-6">
              Sales Trend
            </h2>
            {reportData?.report?.length > 0 ? (
              <div className="space-y-3">
                {reportData.report.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-24 text-sm text-coffee-600 font-medium">
                      {item._id}
                    </div>
                    <div className="flex-1 h-8 bg-cream-100 rounded-lg overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(item.totalSales / maxSales) * 100}%`,
                        }}
                        transition={{ delay: index * 0.05, duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-coffee-500 to-coffee-600 rounded-lg flex items-center justify-end pr-2"
                      >
                        {((item.totalSales / maxSales) * 100) > 15 && (
                          <span className="text-xs text-white font-medium">
                            {formatCurrency(item.totalSales)}
                          </span>
                        )}
                      </motion.div>
                    </div>
                    <div className="w-20 text-right text-sm text-coffee-600">
                      {item.billCount} bills
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-coffee-500">
                No sales data for the selected period
              </div>
            )}
          </Card>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-lg font-semibold text-coffee-900 mb-4">
                Category Performance
              </h2>
              {reportData?.categoryBreakdown?.length > 0 ? (
                <div className="space-y-4">
                  {reportData.categoryBreakdown.map((category, index) => {
                    const colors = {
                      Tea: 'bg-green-500',
                      Coffee: 'bg-coffee-500',
                      Snacks: 'bg-orange-500',
                    };
                    return (
                      <motion.div
                        key={category._id || index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-cream-50 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full ${colors[category._id] || 'bg-gray-400'}`} />
                          <span className="font-medium text-coffee-900">
                            {category._id || 'Unknown'}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-coffee-900">
                            {formatCurrency(category.totalRevenue)}
                          </p>
                          <p className="text-sm text-coffee-500">
                            {category.totalQuantity} items sold
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-coffee-500">
                  No category data available
                </div>
              )}
            </Card>

            {/* Sales Table */}
            <Card>
              <h2 className="text-lg font-semibold text-coffee-900 mb-4">
                Detailed Report
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-coffee-500 border-b border-cream-200">
                      <th className="pb-3 font-medium">Period</th>
                      <th className="pb-3 font-medium text-right">Bills</th>
                      <th className="pb-3 font-medium text-right">Sales</th>
                      <th className="pb-3 font-medium text-right">Avg</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData?.report?.slice(0, 10).map((item, index) => (
                      <tr
                        key={item._id}
                        className="border-b border-cream-100 last:border-0"
                      >
                        <td className="py-3 font-medium text-coffee-900">
                          {item._id}
                        </td>
                        <td className="py-3 text-right text-coffee-600">
                          {item.billCount}
                        </td>
                        <td className="py-3 text-right font-medium text-coffee-900">
                          {formatCurrency(item.totalSales)}
                        </td>
                        <td className="py-3 text-right text-coffee-600">
                          {formatCurrency(item.avgBillValue)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;
