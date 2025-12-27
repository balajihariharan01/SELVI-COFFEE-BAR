import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiHome,
  FiShoppingCart,
  FiPackage,
  FiFileText,
  FiBarChart2,
  FiSettings,
  FiX,
  FiCoffee,
} from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: FiHome, label: 'Dashboard' },
    { path: '/billing', icon: FiShoppingCart, label: 'New Bill' },
    { path: '/products', icon: FiPackage, label: 'Products' },
    { path: '/orders', icon: FiFileText, label: 'Orders' },
    { path: '/reports', icon: FiBarChart2, label: 'Reports' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  const NavItem = ({ path, icon: Icon, label }) => {
    const isActive = location.pathname === path;
    
    return (
      <NavLink
        to={path}
        onClick={onClose}
        className={`
          flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
          ${isActive 
            ? 'bg-coffee-600 text-white shadow-md' 
            : 'text-coffee-700 hover:bg-cream-200'
          }
        `}
      >
        <Icon className="w-5 h-5" />
        <span className="font-medium">{label}</span>
        {isActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute left-0 w-1 h-8 bg-coffee-800 rounded-r-full"
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
      </NavLink>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`
          fixed top-0 left-0 z-50 h-full w-[280px] bg-cream-50 border-r border-cream-200
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-cream-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-coffee-600 rounded-xl flex items-center justify-center shadow-md">
                <FiCoffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-coffee-900">Selvi</h1>
                <p className="text-xs text-coffee-500">Coffee Bar</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-cream-200 transition-colors"
            >
              <FiX className="w-5 h-5 text-coffee-600" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <NavItem key={item.path} {...item} />
            ))}
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-cream-200">
            <p className="text-xs text-coffee-400 text-center">
              © 2024 Selvi Coffee Bar
            </p>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
