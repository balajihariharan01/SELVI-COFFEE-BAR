import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiDollarSign,
  FiShoppingCart,
  FiTrendingUp,
  FiPackage,
  FiArrowRight,
  FiClock,
} from 'react-icons/fi';
import { dashboardAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Today's Sales",
      value: formatCurrency(stats?.today?.sales || 0),
      icon: FiDollarSign,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: "Today's Bills",
      value: stats?.today?.billCount || 0,
      icon: FiShoppingCart,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Monthly Sales',
      value: formatCurrency(stats?.month?.sales || 0),
      icon: FiTrendingUp,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Available Products',
      value: stats?.products?.available || 0,
      icon: FiPackage,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-coffee-900">
            Dashboard
          </h1>
          <p className="text-coffee-500">Welcome back! Here's your business overview.</p>
        </div>
        <Link to="/billing">
          <Button variant="primary" size="lg" icon={FiShoppingCart}>
            New Bill
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statCards.map((stat, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card hover className="relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bgColor} rounded-bl-full opacity-50`} />
              <div className="relative">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <p className="text-sm text-coffee-500 mb-1">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.textColor}`}>
                  {stat.value}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions & Best Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h2 className="text-lg font-semibold text-coffee-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/billing">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-coffee-600 text-white rounded-xl text-center cursor-pointer hover:bg-coffee-700 transition-colors"
                >
                  <FiShoppingCart className="w-8 h-8 mx-auto mb-2" />
                  <span className="font-medium">New Bill</span>
                </motion.div>
              </Link>
              <Link to="/products">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-sage-600 text-white rounded-xl text-center cursor-pointer hover:bg-sage-700 transition-colors"
                >
                  <FiPackage className="w-8 h-8 mx-auto mb-2" />
                  <span className="font-medium">Products</span>
                </motion.div>
              </Link>
              <Link to="/orders">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-blue-500 text-white rounded-xl text-center cursor-pointer hover:bg-blue-600 transition-colors"
                >
                  <FiClock className="w-8 h-8 mx-auto mb-2" />
                  <span className="font-medium">Orders</span>
                </motion.div>
              </Link>
              <Link to="/reports">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 bg-purple-500 text-white rounded-xl text-center cursor-pointer hover:bg-purple-600 transition-colors"
                >
                  <FiTrendingUp className="w-8 h-8 mx-auto mb-2" />
                  <span className="font-medium">Reports</span>
                </motion.div>
              </Link>
            </div>
          </Card>
        </motion.div>

        {/* Best Sellers */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-coffee-900">
                Best Sellers (This Month)
              </h2>
            </div>
            <div className="space-y-3">
              {stats?.bestSellers?.length > 0 ? (
                stats.bestSellers.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-cream-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' :
                        index === 1 ? 'bg-gray-400' :
                        index === 2 ? 'bg-amber-600' : 'bg-coffee-400'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="font-medium text-coffee-800">{item._id}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-coffee-900">{item.totalQuantity} sold</p>
                      <p className="text-sm text-coffee-500">{formatCurrency(item.totalRevenue)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-coffee-500 py-4">No sales data yet</p>
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-coffee-900">
              Recent Orders
            </h2>
            <Link to="/orders">
              <Button variant="ghost" size="sm" icon={FiArrowRight} iconPosition="right">
                View All
              </Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-coffee-500 border-b border-cream-200">
                  <th className="pb-3 font-medium">Bill No.</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Payment</th>
                  <th className="pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentBills?.length > 0 ? (
                  stats.recentBills.map((bill) => (
                    <tr key={bill._id} className="border-b border-cream-100 last:border-0">
                      <td className="py-3 font-medium text-coffee-900">{bill.billNumber}</td>
                      <td className="py-3 text-coffee-800">{formatCurrency(bill.totalAmount)}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          bill.paymentMethod === 'Cash' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {bill.paymentMethod}
                        </span>
                      </td>
                      <td className="py-3 text-coffee-500">
                        {new Date(bill.createdAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-coffee-500">
                      No orders yet today
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Payment Breakdown */}
      {stats?.paymentBreakdown?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <h2 className="text-lg font-semibold text-coffee-900 mb-4">
              Today's Payment Breakdown
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.paymentBreakdown.map((payment) => (
                <div
                  key={payment._id}
                  className={`p-4 rounded-xl ${
                    payment._id === 'Cash' ? 'bg-green-50' : 
                    payment._id === 'UPI' ? 'bg-blue-50' : 'bg-purple-50'
                  }`}
                >
                  <p className={`text-sm font-medium ${
                    payment._id === 'Cash' ? 'text-green-600' : 
                    payment._id === 'UPI' ? 'text-blue-600' : 'text-purple-600'
                  }`}>
                    {payment._id}
                  </p>
                  <p className="text-2xl font-bold text-coffee-900 mt-1">
                    {formatCurrency(payment.total)}
                  </p>
                  <p className="text-sm text-coffee-500">{payment.count} bills</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
