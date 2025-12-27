import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiCoffee } from 'react-icons/fi';
import Button from '../components/ui/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-32 h-32 bg-coffee-100 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <FiCoffee className="w-16 h-16 text-coffee-400" />
        </motion.div>

        <h1 className="text-6xl font-display font-bold text-coffee-900 mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-coffee-700 mb-2">
          Page Not Found
        </h2>
        <p className="text-coffee-500 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for seems to have wandered off like steam from a hot cup of coffee.
        </p>

        <Link to="/">
          <Button variant="primary" size="lg" icon={FiHome}>
            Go Back Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
