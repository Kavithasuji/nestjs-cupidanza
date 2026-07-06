import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, Mail, Lock, ArrowRight } from 'lucide-react';
import type { LoginType } from '../../shared/types';
import Modal from './Modal';
import Button from './Button';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [loginType, setLoginType] = useState<LoginType | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginTypeSelect = (type: LoginType) => {
    setLoginType(type);
  };

  const handleBack = () => {
    setLoginType(null);
    setEmail('');
    setPassword('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { loginType, email, password });
    // Handle login logic here
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      {!loginType ? (
        // Login Type Selection
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-primary mb-2">Welcome Back</h3>
            <p className="text-gray-600">Choose your login type to continue</p>
          </div>

          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLoginTypeSelect('customer')}
              className="w-full p-6 rounded-16 border-2 border-gray-200 hover:border-accent hover:bg-accent/5 transition-all duration-300 text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                  <User className="w-6 h-6 text-accent group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Customer Login</h4>
                  <p className="text-sm text-gray-500">Shop and manage your orders</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 ml-auto group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLoginTypeSelect('organizer')}
              className="w-full p-6 rounded-16 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-300 text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Building2 className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary">Organizer Login</h4>
                  <p className="text-sm text-gray-500">Manage your fashion events</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 ml-auto group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </motion.button>
          </div>
        </div>
      ) : (
        // Login Form
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-primary rotate-180" />
            </button>
            <div>
              <h3 className="text-2xl font-bold text-primary">
                {loginType === 'customer' ? 'Customer' : 'Organizer'} Login
              </h3>
              <p className="text-gray-600">Enter your credentials to continue</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-12 border-2 border-gray-200 focus:border-accent focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-12 border-2 border-gray-200 focus:border-accent focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-accent hover:underline">
                Forgot password?
              </a>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              type="submit"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Sign In
            </Button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <a href="#" className="text-accent hover:underline font-medium">
                Sign up
              </a>
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default LoginModal;
