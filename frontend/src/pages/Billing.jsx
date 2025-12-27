import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus,
  FiMinus,
  FiTrash2,
  FiShoppingCart,
  FiCreditCard,
  FiDollarSign,
  FiSmartphone,
  FiCheck,
  FiPrinter,
} from 'react-icons/fi';
import { GiTeapot, GiCookie } from 'react-icons/gi';
import { FaCoffee } from 'react-icons/fa';
import { productAPI, billAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';
import Receipt from '../components/Receipt';
import toast from 'react-hot-toast';
import { useReactToPrint } from 'react-to-print';

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [createdBill, setCreatedBill] = useState(null);
  const [processing, setProcessing] = useState(false);
  const receiptRef = useRef();
  const navigate = useNavigate();

  const categories = ['All', 'Tea', 'Coffee', 'Snacks'];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAvailable();
      setProducts(response.data.data);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Tea':
        return GiTeapot;
      case 'Coffee':
        return FaCoffee;
      case 'Snacks':
        return GiCookie;
      default:
        return FaCoffee;
    }
  };

  const filteredProducts = products.filter(
    (product) => categoryFilter === 'All' || product.category === categoryFilter
  );

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.product === product._id);
    
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.product === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ]);
    }
    
    // Quick feedback
    toast.success(`${product.name} added`, { duration: 1000, icon: '🛒' });
  };

  const updateQuantity = (productId, delta) => {
    setCart(
      cart
        .map((item) => {
          if (item.product === productId) {
            const newQuantity = item.quantity + delta;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.product !== productId));
    toast.success('Item removed');
  };

  const clearCart = () => {
    setCart([]);
    toast.success('Cart cleared');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Please add items to the cart');
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleCreateBill = async () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    setProcessing(true);
    try {
      const billData = {
        items: cart.map((item) => ({
          product: item.product,
          quantity: item.quantity,
        })),
        paymentMethod,
      };

      const response = await billAPI.create(billData);
      setCreatedBill(response.data.data);
      setIsCheckoutOpen(false);
      setIsReceiptOpen(true);
      setCart([]);
      toast.success('Bill created successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create bill');
    } finally {
      setProcessing(false);
    }
  };

  const handlePrint = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `Receipt-${createdBill?.billNumber}`,
  });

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

  return (
    <div className="h-[calc(100vh-120px)]">
      <div className="flex flex-col lg:flex-row gap-4 h-full">
        {/* Products Section */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-display font-bold text-coffee-900">
                New Bill
              </h1>
              <p className="text-coffee-500">Select items to add to bill</p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {categories.map((category) => {
              const Icon = getCategoryIcon(category);
              return (
                <button
                  key={category}
                  onClick={() => setCategoryFilter(category)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                    categoryFilter === category
                      ? 'bg-coffee-600 text-white shadow-md'
                      : 'bg-white text-coffee-700 hover:bg-cream-100 shadow-soft'
                  }`}
                >
                  {category !== 'All' && <Icon className="w-4 h-4" />}
                  {category}
                </button>
              );
            })}
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filteredProducts.map((product) => {
                const Icon = getCategoryIcon(product.category);
                const inCart = cart.find((item) => item.product === product._id);
                
                return (
                  <motion.button
                    key={product._id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToCart(product)}
                    className={`relative bg-white rounded-xl p-4 text-left shadow-soft hover:shadow-md transition-all ${
                      inCart ? 'ring-2 ring-coffee-500' : ''
                    }`}
                  >
                    {inCart && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-coffee-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {inCart.quantity}
                      </span>
                    )}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${
                      product.category === 'Tea' ? 'bg-green-100' :
                      product.category === 'Coffee' ? 'bg-coffee-100' : 'bg-orange-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        product.category === 'Tea' ? 'text-green-600' :
                        product.category === 'Coffee' ? 'text-coffee-600' : 'text-orange-600'
                      }`} />
                    </div>
                    <h3 className="font-medium text-coffee-900 text-sm mb-1 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-lg font-bold text-coffee-700">
                      {formatCurrency(product.price)}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cart Section */}
        <div className="w-full lg:w-96 flex flex-col bg-white rounded-xl shadow-soft overflow-hidden">
          {/* Cart Header */}
          <div className="p-4 bg-coffee-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiShoppingCart className="w-5 h-5" />
                <h2 className="font-semibold">Current Bill</h2>
              </div>
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-sm text-coffee-200 hover:text-white transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            <p className="text-coffee-200 text-sm mt-1">
              {getCartItemsCount()} items
            </p>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[300px] lg:max-h-none">
            <AnimatePresence>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-coffee-400 py-8">
                  <FiShoppingCart className="w-12 h-12 mb-2" />
                  <p>Cart is empty</p>
                  <p className="text-sm">Click on items to add</p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.product}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center justify-between p-3 bg-cream-50 rounded-xl"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-coffee-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-coffee-500">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-white rounded-lg shadow-sm">
                        <button
                          onClick={() => updateQuantity(item.product, -1)}
                          className="p-2 text-coffee-600 hover:bg-cream-100 rounded-l-lg transition-colors"
                        >
                          <FiMinus className="w-4 h-4" />
                        </button>
                        <span className="px-3 font-semibold text-coffee-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product, 1)}
                          className="p-2 text-coffee-600 hover:bg-cream-100 rounded-r-lg transition-colors"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Cart Footer */}
          <div className="p-4 border-t border-cream-200 bg-cream-50">
            {/* Subtotal */}
            <div className="space-y-2 mb-4">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between text-sm text-coffee-600">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            
            {/* Total */}
            <div className="flex justify-between items-center py-3 border-t border-cream-300 mb-4">
              <span className="text-lg font-semibold text-coffee-900">Total</span>
              <span className="text-2xl font-bold text-coffee-700">
                {formatCurrency(getCartTotal())}
              </span>
            </div>

            {/* Checkout Button */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleCheckout}
              disabled={cart.length === 0}
              icon={FiCreditCard}
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <Modal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title="Complete Payment"
        size="md"
      >
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-cream-50 rounded-xl p-4">
            <h3 className="font-semibold text-coffee-900 mb-3">Order Summary</h3>
            <div className="space-y-2 mb-3">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between text-sm">
                  <span className="text-coffee-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-coffee-800">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-cream-300 flex justify-between">
              <span className="font-semibold text-coffee-900">Total Amount</span>
              <span className="text-xl font-bold text-coffee-700">
                {formatCurrency(getCartTotal())}
              </span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-semibold text-coffee-900 mb-3">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('Cash')}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'Cash'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-cream-300 hover:border-cream-400'
                }`}
              >
                <FiDollarSign className="w-6 h-6" />
                <span className="font-medium">Cash</span>
                {paymentMethod === 'Cash' && (
                  <FiCheck className="w-5 h-5 text-green-500" />
                )}
              </button>
              <button
                onClick={() => setPaymentMethod('UPI')}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-cream-300 hover:border-cream-400'
                }`}
              >
                <FiSmartphone className="w-6 h-6" />
                <span className="font-medium">UPI</span>
                {paymentMethod === 'UPI' && (
                  <FiCheck className="w-5 h-5 text-blue-500" />
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setIsCheckoutOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="success"
              fullWidth
              onClick={handleCreateBill}
              loading={processing}
              icon={FiCheck}
            >
              Confirm Payment
            </Button>
          </div>
        </div>
      </Modal>

      {/* Receipt Modal */}
      <Modal
        isOpen={isReceiptOpen}
        onClose={() => {
          setIsReceiptOpen(false);
          setCreatedBill(null);
        }}
        title="Payment Successful"
        size="md"
      >
        <div className="space-y-4">
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiCheck className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-lg font-semibold text-coffee-900">
              Bill #{createdBill?.billNumber}
            </p>
            <p className="text-coffee-500">
              Amount: {formatCurrency(createdBill?.totalAmount || 0)}
            </p>
          </div>

          {/* Receipt Preview */}
          <div className="bg-cream-50 rounded-xl p-4 max-h-[300px] overflow-y-auto">
            <div ref={receiptRef}>
              <Receipt bill={createdBill} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                setIsReceiptOpen(false);
                setCreatedBill(null);
              }}
            >
              Close
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handlePrint}
              icon={FiPrinter}
            >
              Print Receipt
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Billing;
