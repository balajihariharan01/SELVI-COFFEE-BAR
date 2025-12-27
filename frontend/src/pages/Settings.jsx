import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiUser,
  FiLock,
  FiMail,
  FiCoffee,
  FiSave,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await authAPI.updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      toast.success('Password updated successfully');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiLock },
    { id: 'about', label: 'About', icon: FiCoffee },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-coffee-900">
          Settings
        </h1>
        <p className="text-coffee-500">Manage your account preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-coffee-600 text-white shadow-md'
                : 'bg-white text-coffee-700 hover:bg-cream-100 shadow-soft'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'profile' && (
          <Card>
            <h2 className="text-lg font-semibold text-coffee-900 mb-6">
              Profile Information
            </h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-coffee-600 rounded-2xl flex items-center justify-center">
                  <FiUser className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-coffee-900">
                    {user?.name || 'Admin'}
                  </h3>
                  <p className="text-coffee-500">{user?.role || 'Administrator'}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Full Name"
                    icon={FiUser}
                    value={user?.name || ''}
                    disabled
                  />
                </div>
                <div>
                  <Input
                    label="Email Address"
                    icon={FiMail}
                    value={user?.email || ''}
                    disabled
                  />
                </div>
              </div>

              <div className="p-4 bg-cream-50 rounded-xl">
                <p className="text-sm text-coffee-600">
                  <strong>Note:</strong> Contact system administrator to update profile information.
                </p>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'security' && (
          <Card>
            <h2 className="text-lg font-semibold text-coffee-900 mb-6">
              Change Password
            </h2>
            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
              <div>
                <label className="label">Current Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="w-5 h-5 text-coffee-400" />
                  </div>
                  <input
                    type={showPasswords.current ? 'text' : 'password'}
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, currentPassword: e.target.value })
                    }
                    className="input pl-10 pr-10"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, current: !showPasswords.current })
                    }
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.current ? (
                      <FiEyeOff className="w-5 h-5 text-coffee-400" />
                    ) : (
                      <FiEye className="w-5 h-5 text-coffee-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="label">New Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="w-5 h-5 text-coffee-400" />
                  </div>
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, newPassword: e.target.value })
                    }
                    className="input pl-10 pr-10"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, new: !showPasswords.new })
                    }
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.new ? (
                      <FiEyeOff className="w-5 h-5 text-coffee-400" />
                    ) : (
                      <FiEye className="w-5 h-5 text-coffee-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="label">Confirm New Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="w-5 h-5 text-coffee-400" />
                  </div>
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                    }
                    className="input pl-10 pr-10"
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })
                    }
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPasswords.confirm ? (
                      <FiEyeOff className="w-5 h-5 text-coffee-400" />
                    ) : (
                      <FiEye className="w-5 h-5 text-coffee-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  icon={FiSave}
                  loading={loading}
                >
                  Update Password
                </Button>
              </div>
            </form>
          </Card>
        )}

        {activeTab === 'about' && (
          <Card>
            <div className="text-center py-8">
              <div className="w-24 h-24 bg-coffee-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FiCoffee className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-display font-bold text-coffee-900 mb-2">
                Selvi Coffee Bar
              </h2>
              <p className="text-coffee-500 mb-6">POS & Billing System</p>

              <div className="max-w-md mx-auto space-y-4 text-left">
                <div className="flex justify-between py-3 border-b border-cream-200">
                  <span className="text-coffee-600">Version</span>
                  <span className="font-medium text-coffee-900">1.0.0</span>
                </div>
                <div className="flex justify-between py-3 border-b border-cream-200">
                  <span className="text-coffee-600">Built with</span>
                  <span className="font-medium text-coffee-900">React + Node.js</span>
                </div>
                <div className="flex justify-between py-3 border-b border-cream-200">
                  <span className="text-coffee-600">Database</span>
                  <span className="font-medium text-coffee-900">MongoDB</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-coffee-600">Developer</span>
                  <span className="font-medium text-coffee-900">Custom Solution</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-cream-50 rounded-xl">
                <p className="text-sm text-coffee-600">
                  A complete point-of-sale solution designed for tea and coffee shops.
                  Features include billing, product management, sales reports, and more.
                </p>
              </div>
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
};

export default Settings;
