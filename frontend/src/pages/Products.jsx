import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiFilter,
  FiToggleLeft,
  FiToggleRight,
  FiCoffee,
} from 'react-icons/fi';
import { GiTeapot, GiCookie } from 'react-icons/gi';
import { productAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import toast from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Tea',
    price: '',
    description: '',
    isAvailable: true,
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const categories = ['All', 'Tea', 'Coffee', 'Snacks'];

  useEffect(() => {
    fetchProducts();
  }, [categoryFilter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (categoryFilter !== 'All') {
        params.category = categoryFilter;
      }
      const response = await productAPI.getAll(params);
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
        return FiCoffee;
      case 'Snacks':
        return GiCookie;
      default:
        return FiCoffee;
    }
  };

  const getCategoryBadgeVariant = (category) => {
    switch (category) {
      case 'Tea':
        return 'tea';
      case 'Coffee':
        return 'coffee';
      case 'Snacks':
        return 'snacks';
      default:
        return 'default';
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Product name is required';
    }
    if (!formData.price || formData.price <= 0) {
      errors.price = 'Valid price is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      if (editingProduct) {
        await productAPI.update(editingProduct._id, formData);
        toast.success('Product updated successfully');
      } else {
        await productAPI.create(formData);
        toast.success('Product created successfully');
      }
      fetchProducts();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await productAPI.delete(id);
      toast.success('Product deleted successfully');
      setDeleteConfirm(null);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleToggleAvailability = async (id) => {
    try {
      await productAPI.toggleAvailability(id);
      toast.success('Availability updated');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to update availability');
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Tea',
      price: '',
      description: '',
      isAvailable: true,
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description || '',
      isAvailable: product.isAvailable,
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Tea',
      price: '',
      description: '',
      isAvailable: true,
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-coffee-900">
            Products
          </h1>
          <p className="text-coffee-500">Manage your menu items</p>
        </div>
        <Button variant="primary" icon={FiPlus} onClick={openAddModal}>
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              icon={FiSearch}
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  categoryFilter === category
                    ? 'bg-coffee-600 text-white'
                    : 'bg-cream-100 text-coffee-700 hover:bg-cream-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Products Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          description={searchTerm ? 'Try adjusting your search' : 'Add your first product to get started'}
          action={
            !searchTerm && (
              <Button variant="primary" icon={FiPlus} onClick={openAddModal}>
                Add Product
              </Button>
            )
          }
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => {
              const CategoryIcon = getCategoryIcon(product.category);
              return (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`bg-white rounded-xl shadow-soft p-4 ${
                    !product.isAvailable ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      product.category === 'Tea' ? 'bg-green-100' :
                      product.category === 'Coffee' ? 'bg-coffee-100' : 'bg-orange-100'
                    }`}>
                      <CategoryIcon className={`w-6 h-6 ${
                        product.category === 'Tea' ? 'text-green-600' :
                        product.category === 'Coffee' ? 'text-coffee-600' : 'text-orange-600'
                      }`} />
                    </div>
                    <Badge variant={getCategoryBadgeVariant(product.category)}>
                      {product.category}
                    </Badge>
                  </div>

                  <h3 className="font-semibold text-coffee-900 mb-1">{product.name}</h3>
                  <p className="text-2xl font-bold text-coffee-700 mb-3">
                    {formatCurrency(product.price)}
                  </p>

                  {product.description && (
                    <p className="text-sm text-coffee-500 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-cream-200">
                    <button
                      onClick={() => handleToggleAvailability(product._id)}
                      className={`flex items-center gap-1.5 text-sm font-medium ${
                        product.isAvailable ? 'text-green-600' : 'text-red-500'
                      }`}
                    >
                      {product.isAvailable ? (
                        <>
                          <FiToggleRight className="w-5 h-5" />
                          Available
                        </>
                      ) : (
                        <>
                          <FiToggleLeft className="w-5 h-5" />
                          Unavailable
                        </>
                      )}
                    </button>
                    <div className="flex gap-1">
                      <button
                        onClick={() => openEditModal(product)}
                        className="p-2 rounded-lg hover:bg-cream-100 text-coffee-600 transition-colors"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(product)}
                        className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Product Name"
            placeholder="e.g., Masala Tea"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={formErrors.name}
          />

          <div>
            <label className="label">Category</label>
            <div className="flex gap-2">
              {['Tea', 'Coffee', 'Snacks'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat })}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                    formData.category === cat
                      ? 'bg-coffee-600 text-white'
                      : 'bg-cream-100 text-coffee-700 hover:bg-cream-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Price (₹)"
            type="number"
            placeholder="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || '' })}
            error={formErrors.price}
          />

          <div>
            <label className="label">Description (Optional)</label>
            <textarea
              placeholder="Add a description..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input min-h-[80px] resize-none"
            />
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-sm font-medium text-coffee-700">Available for sale</span>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, isAvailable: !formData.isAvailable })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                formData.isAvailable ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  formData.isAvailable ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" fullWidth onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth loading={submitting}>
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Product"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiTrash2 className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-coffee-700 mb-2">
            Are you sure you want to delete
          </p>
          <p className="font-semibold text-coffee-900 mb-4">
            "{deleteConfirm?.name}"?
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

export default Products;
