import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Building2, MapPin, Globe, FileText, ArrowRight, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import OrganizerCard from '../../components/organizer/OrganizerCard';
import OrganizerInput from '../../components/organizer/OrganizerInput';
import OrganizerTextarea from '../../components/organizer/OrganizerTextarea';
import OrganizerButton from '../../components/organizer/OrganizerButton';
import FileUpload from '../../components/organizer/FileUpload';
import Stepper from '../../components/organizer/Stepper';
import { authService } from '../../services/auth.service';
import { businessProfileSchema, type BusinessProfileFormData } from '../../lib/validations';

const BusinessProfile: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);

  const steps = [
    { id: 1, label: 'Account Details', status: 'completed' as const },
    { id: 2, label: 'Verify Email', status: 'completed' as const },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessProfileFormData>({
    resolver: zodResolver(businessProfileSchema),
    defaultValues: {
      businessName: '',
      businessType: '',
      gstNumber: '',
      businessAddress: '',
      country: '',
      state: '',
      city: '',
      pincode: '',
      website: '',
      businessDescription: '',
    },
  });

  const onSubmit = async (data: BusinessProfileFormData) => {
    try {
      setLoading(true);
      await authService.createBusinessProfile({
        ...data,
        businessLogo: logoFile,
        businessBanner: bannerFile,
      });
      navigate('/organizer/dashboard');
    } catch (error) {
      console.error('Business profile error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-white to-secondary flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl"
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
              Business Profile
            </h1>
            <p className="text-gray-600 text-sm">
              Step 3 of 3: Complete your business information
            </p>
          </div>

          {/* Stepper */}
          <Stepper steps={steps} />

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <OrganizerInput
                label="Business Name"
                type="text"
                placeholder="Enter your business name"
                icon={<Building2 className="w-5 h-5" />}
                {...register('businessName')}
                error={errors.businessName?.message}
              />

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Business Type <span className="text-accent ml-1">*</span>
                </label>
                <select
                  {...register('businessType')}
                  className={`w-full px-4 py-3 rounded-12 border-2 font-medium transition-all duration-300 outline-none ${
                    errors.businessType
                      ? 'border-red-500 focus:border-red-500 focus:shadow-sm'
                      : 'border-gray-200 focus:border-accent focus:shadow-sm'
                  }`}
                >
                  <option value="">Select business type</option>
                  <option value="retail">Retail</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="design">Design Studio</option>
                  <option value="distribution">Distribution</option>
                </select>
                {errors.businessType && (
                  <p className="text-xs text-red-500 mt-1">{errors.businessType.message}</p>
                )}
              </div>
            </div>

            <OrganizerInput
              label="GST Number (Optional)"
              type="text"
              placeholder="Enter your GST number"
              {...register('gstNumber')}
              error={errors.gstNumber?.message}
            />

            <OrganizerInput
              label="Business Address"
              type="text"
              placeholder="Enter your business address"
              icon={<MapPin className="w-5 h-5" />}
              {...register('businessAddress')}
              error={errors.businessAddress?.message}
            />

            <div className="grid md:grid-cols-3 gap-4">
              <OrganizerInput
                label="Country"
                type="text"
                placeholder="Country"
                {...register('country')}
                error={errors.country?.message}
              />

              <OrganizerInput
                label="State"
                type="text"
                placeholder="State"
                {...register('state')}
                error={errors.state?.message}
              />

              <OrganizerInput
                label="City"
                type="text"
                placeholder="City"
                {...register('city')}
                error={errors.city?.message}
              />
            </div>

            <OrganizerInput
              label="Pincode"
              type="text"
              placeholder="Enter 6-digit pincode"
              {...register('pincode')}
              error={errors.pincode?.message}
            />

            <OrganizerInput
              label="Website (Optional)"
              type="text"
              placeholder="https://yourwebsite.com"
              icon={<Globe className="w-5 h-5" />}
              {...register('website')}
              error={errors.website?.message}
            />

            <OrganizerTextarea
              label="Business Description"
              placeholder="Describe your business in detail"
              rows={4}
              {...register('businessDescription')}
              error={errors.businessDescription?.message}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <FileUpload
                label="Business Logo (Optional)"
                accept="image/*"
                value={logoFile}
                onChange={setLogoFile}
              />

              <FileUpload
                label="Business Banner (Optional)"
                accept="image/*"
                value={bannerFile}
                onChange={setBannerFile}
              />
            </div>

            <OrganizerButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              icon={<CheckCircle className="w-5 h-5" />}
              iconPosition="right"
            >
              Submit Profile
            </OrganizerButton>
          </form>
        </OrganizerCard>
      </motion.div>
    </div>
  );
};

export default BusinessProfile;
