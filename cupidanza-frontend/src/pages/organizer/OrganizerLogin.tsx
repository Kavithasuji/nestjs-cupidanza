import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Building2, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import OrganizerCard from '../../components/organizer/OrganizerCard';
import OrganizerInput from '../../components/organizer/OrganizerInput';
import OrganizerButton from '../../components/organizer/OrganizerButton';
import { authService } from '../../services/auth.service';
import { loginSchema, type LoginFormData } from '../../lib/validations';

const OrganizerLogin: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      await authService.login(data);
      navigate('/organizer/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    navigate('/organizer/register');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-white to-secondary flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <OrganizerCard className="p-8" glassmorphism>
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-16 h-16 bg-gradient-to-br from-accent to-rose-700 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Building2 className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Organizer Login
            </h1>
            <p className="text-gray-600 text-sm">
              Sign in to manage your fashion business
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <OrganizerInput
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={<Mail className="w-5 h-5" />}
              {...register('email')}
              error={errors.email?.message}
            />

            <OrganizerInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={<Lock className="w-5 h-5" />}
              {...register('password')}
              error={errors.password?.message}
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-accent hover:underline font-medium">
                Forgot password?
              </a>
            </div>

            <OrganizerButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Sign In
            </OrganizerButton>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don't have a Professional Account?{' '}
              <button
                type="button"
                onClick={handleRegister}
                className="text-accent font-semibold hover:underline"
              >
                Register
              </button>
            </p>
          </div>
        </OrganizerCard>
      </motion.div>
    </div>
  );
};

export default OrganizerLogin;
