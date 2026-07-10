import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, RefreshCw, ArrowRight, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import OrganizerCard from '../../components/organizer/OrganizerCard';
import OrganizerButton from '../../components/organizer/OrganizerButton';
import OtpInput from '../../components/organizer/OtpInput';
import Stepper from '../../components/organizer/Stepper';
import { authService } from '../../services/auth.service';
import { otpSchema, type OtpFormData } from '../../lib/validations';

const VerifyEmail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const email = location.state?.email || '';
  const registrationData = location.state?.registrationData || {};

  const steps = [
    { id: 1, label: 'Account Details', status: 'completed' as const },
    { id: 2, label: 'Verify Email', status: 'active' as const },
    // { id: 3, label: 'Business Profile', status: 'pending' as const },
  ];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: '',
    },
  });

  useEffect(() => {
    if (!email) {
      navigate('/organizer/register');
    }
  }, [email, navigate]);

  const maskEmail = (email: string) => {
    const [local, domain] = email.split('@');
    const maskedLocal = local.substring(0, 2) + '******' + local.substring(local.length - 1);
    return maskedLocal + '@' + domain;
  };

  const onSubmit = async (data: OtpFormData) => {
  try {
    setLoading(true);

    await authService.verifyEmailOtp({
      ...registrationData,
      email,
      otp: data.otp,
    });

    navigate('/organizer/login');
  } catch (error) {
    console.error('OTP verification error:', error);
  } finally {
    setLoading(false);
  }
};

  const handleResendOtp = async () => {
    try {
      setResending(true);
      await authService.sendEmailOtp(email);
      setCountdown(60);
      toast.success('OTP resent successfully!');
    } catch (error) {
      console.error('Resend OTP error:', error);
    } finally {
      setResending(false);
    }
  };

  useEffect(() => {
    let interval: number;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdown]);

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
              <CheckCircle className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Verify Your Email
            </h1>
            <p className="text-gray-600 text-sm">
              We've sent a 6-digit code to
            </p>
            <p className="text-accent font-semibold mt-1">
              {maskEmail(email)}
            </p>
          </div>

          {/* Stepper */}
          <Stepper steps={steps} />

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="py-4">
              <OtpInput
                value={watch('otp')}
                onChange={(value) => setValue('otp', value)}
                error={errors.otp?.message}
              />
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resending || countdown > 0}
                className="text-accent hover:underline font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {resending ? (
                  'Sending...'
                ) : countdown > 0 ? (
                  `Resend OTP in ${countdown}s`
                ) : (
                  'Resend OTP'
                )}
              </button>
            </div>

            <OrganizerButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Verify OTP
            </OrganizerButton>
          </form>
        </OrganizerCard>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
