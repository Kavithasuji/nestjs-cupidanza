import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Building2, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import OrganizerCard from '../../components/organizer/OrganizerCard';
import OrganizerInput from '../../components/organizer/OrganizerInput';
import OrganizerButton from '../../components/organizer/OrganizerButton';
import Stepper from '../../components/organizer/Stepper';
import { authService } from '../../services/auth.service';
import { registerSchema, type RegisterFormData } from '../../lib/validations';

const OrganizerRegister: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const steps = [
    { id: 1, label: 'Account Details', status: 'active' as const },
    { id: 2, label: 'Verify Email', status: 'pending' as const },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      companyName: '',
      email: '',
      password: '',
      confirmPassword: '',
      professionalType: '',
      termsAccepted: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      const response = await authService.register(data);
      navigate('/organizer/verify-email', { 
        state: { 
          email: data.email,
          registrationData: data 
        } 
      });
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/organizer/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-white to-secondary flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="mb-4 flex items-center gap-2 text-gray-600 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Login</span>
        </button>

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
              Create Professional Account
            </h1>
            <p className="text-gray-600 text-sm">
              Step 1 of 3: Account Details
            </p>
          </div>

          {/* Stepper */}
          <Stepper steps={steps} />

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <OrganizerInput
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                icon={<User className="w-5 h-5" />}
                {...register('firstName')}
                error={errors.firstName?.message}
              />

              <OrganizerInput
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                icon={<User className="w-5 h-5" />}
                {...register('lastName')}
                error={errors.lastName?.message}
              />
            </div>

            <OrganizerInput
              label="Company Name"
              type="text"
              placeholder="Enter your company name"
              icon={<Building2 className="w-5 h-5" />}
              {...register('companyName')}
              error={errors.companyName?.message}
            />

            <OrganizerInput
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={<Mail className="w-5 h-5" />}
              {...register('email')}
              error={errors.email?.message}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <OrganizerInput
                label="Password"
                type="password"
                placeholder="Create a password"
                icon={<Lock className="w-5 h-5" />}
                {...register('password')}
                error={errors.password?.message}
              />

              <OrganizerInput
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                icon={<Lock className="w-5 h-5" />}
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Professional Type <span className="text-accent ml-1">*</span>
              </label>
              <select
                {...register('professionalType')}
                className={`w-full px-4 py-3 rounded-12 border-2 font-medium transition-all duration-300 outline-none ${
                  errors.professionalType
                    ? 'border-red-500 focus:border-red-500 focus:shadow-sm'
                    : 'border-gray-200 focus:border-accent focus:shadow-sm'
                }`}
              >
                <option value="">Select professional type</option>
                <option value="retailer">Retailer</option>
                <option value="wholesaler">Wholesaler</option>
                <option value="designer">Fashion Designer</option>
                <option value="manufacturer">Manufacturer</option>
                <option value="distributor">Distributor</option>
              </select>
              {errors.professionalType && (
                <p className="text-xs text-red-500 mt-1">{errors.professionalType.message}</p>
              )}
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('termsAccepted')}
                className="w-4 h-4 mt-1 rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span className="text-sm text-gray-600">
                I agree to the{' '}
                <a href="#" className="text-accent hover:underline">
                  Terms and Conditions
                </a>
              </span>
            </label>
            {errors.termsAccepted && (
              <p className="text-xs text-red-500 -mt-4">{errors.termsAccepted.message}</p>
            )}

            <OrganizerButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Continue
            </OrganizerButton>
          </form>
        </OrganizerCard>
      </motion.div>
    </div>
  );
};

export default OrganizerRegister;
