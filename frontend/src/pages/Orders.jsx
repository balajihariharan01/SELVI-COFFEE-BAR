import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiCalendar,
  FiEye,
  FiTrash2,
  FiPrinter,
  FiFilter,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { billAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import Receipt from '../components/Receipt';
import toast from 'react-hot-toast';
import { useReactToPrint } from 'react-to-print';

const Orders = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBill, setSelectedBill] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    paymentMethod: '',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [showFilters, setShowFilters] = useState(false);
  const receiptRef = useRef();

  useEffect(() => {
    fetchBills();
  }, [pagination.page, filters]);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const params = {
        page: pagination.page,
        limit: 10,
        ...filters,
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });

      const response = await billAPI.getAll(params);
      setBills(response.data.data);
      setPagination({
        page: response.data.currentPage,
        totalPages: response.data.totalPages,
        total: response.data.total,
      });
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await billAPI.delete(id);
      toast.success('Order deleted successfully');
      setDeleteConfirm(null);
      fetchBills();
    } catch (error) {
      toast.error('Failed to delete order');
    }
  };

  const handlePrint = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `Receipt-${selectedBill?.billNumber}`,
  });

  const clearFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      paymentMethod: '',
    });
    setPagination({ ...pagination, page: 1 });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const hasActiveFilters = filters.startDate || filters.endDate || filters.paymentMethod;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-coffee-900">
            Orders
          </h1>
          <p className="text-coffee-500">View and manage all bills</p>
        </div>
        <Button
          variant={showFilters ? 'primary' : 'secondary'}
          icon={FiFilter}
          onClick={() => setShowFilters(!showFilters)}
        >
          {hasActiveFilters ? 'Filters Active' : 'Filters'}
        </Button>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="label">From Date</label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => {
                      setFilters({ ...filters, startDate: e.target.value });
                      setPagination({ ...pagination, page: 1 });
                    }}
                    className="input"
                  />
                </div>
                <div className="flex-1">
                  <label className="label">To Date</label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => {
                      setFilters({ ...filters, endDate: e.target.value });
                      setPagination({ ...pagination, page: 1 });
                    }}
                    className="input"
                  />
                </div>
                <div className="flex-1">
                  <label className="label">Payment Method</label>
                  <select
                    value={filters.paymentMethod}
                    onChange={(e) => {
                      setFilters({ ...filters, paymentMethod: e.target.value });
                      setPagination({ ...pagination, page: 1 });
                    }}
                    className="input"
                  >
                    <option value="">All Methods</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    onClick={clearFilters}
                    disabled={!hasActiveFilters}
                  >
                    Clear
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orders Table */}
      <Card padding="none">
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : bills.length === 0 ? (
          <EmptyState
            title="No orders found"
            description={hasActiveFilters ? 'Try adjusting your filters' : 'Orders will appear here'}
            action={
              hasActiveFilters && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-cream-50 text-left text-sm text-coffee-600">
                    <th className="px-6 py-4 font-medium">Bill No.</th>
                    <th className="px-6 py-4 font-medium">Date & Time</th>
                    <th className="px-6 py-4 font-medium">Items</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Payment</th>
                    <th className="px-6 py-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill, index) => (
                    <motion.tr
                      key={bill._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-t border-cream-200 hover:bg-cream-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="font-medium text-coffee-900">
                          {bill.billNumber}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-coffee-600">
                        {formatDateTime(bill.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-coffee-700">
                          {bill.items.length} items
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-coffee-900">
                          {formatCurrency(bill.totalAmount)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={bill.paymentMethod === 'Cash' ? 'success' : 'info'}
                        >
                          {bill.paymentMethod}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedBill(bill)}
                            className="p-2 rounded-lg hover:bg-cream-100 text-coffee-600 transition-colors"
                            title="View Receipt"
                          >
                            <FiEye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(bill)}
                            className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-cream-200">
                <p className="text-sm text-coffee-600">
                  Showing {(pagination.page - 1) * 10 + 1} to{' '}
                  {Math.min(pagination.page * 10, pagination.total)} of{' '}
                  {pagination.total} orders
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={FiChevronLeft}
                    onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                    disabled={pagination.page === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={FiChevronRight}
                    iconPosition="right"
                    onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                    disabled={pagination.page === pagination.totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      {/* View Receipt Modal */}
      <Modal
        isOpen={!!selectedBill}
        onClose={() => setSelectedBill(null)}
        title={`Receipt - ${selectedBill?.billNumber}`}
        size="md"
      >
        {selectedBill && (
          <div className="space-y-4">
            <div className="bg-cream-50 rounded-xl p-4 max-h-[400px] overflow-y-auto">
              <div ref={receiptRef}>
                <Receipt bill={selectedBill} />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setSelectedBill(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                fullWidth
                onClick={handlePrint}
                icon={FiPrinter}
              >
                Print
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Order"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiTrash2 className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-coffee-700 mb-2">
            Are you sure you want to delete order
          </p>
          <p className="font-semibold text-coffee-900 mb-4">
            "{deleteConfirm?.billNumber}"?
          </p>
          <p className="text-sm text-coffee-500 mb-6">
            This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setDeleteConfirm(null)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              fullWidth
              onClick={() => handleDelete(deleteConfirm._id)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Orders;
