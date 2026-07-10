import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

interface OrganizerInputProps {
  label?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  icon?: React.ReactNode;
  className?: string;
  name?: string;
}

const OrganizerInput = forwardRef<HTMLInputElement, OrganizerInputProps>(
  (
    {
      label,
      type = 'text',
      placeholder,
      error,
      disabled = false,
      required = false,
      icon,
      className = '',
      ...rest
    },
    ref
  ) => {
    const baseStyles = 'w-full px-4 py-3 rounded-12 border-2 font-medium transition-all duration-300 outline-none';
    const normalStyles = 'border-gray-200 focus:border-accent focus:shadow-sm';
    const errorStyles = 'border-red-500 focus:border-red-500 focus:shadow-sm';
    const disabledStyles = 'bg-gray-100 cursor-not-allowed opacity-50';

    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-primary mb-1">
            {label}
            {required && <span className="text-accent ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          <motion.input
            whileFocus={{ scale: 1.01 }}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            ref={ref}
            className={`${baseStyles} ${error ? errorStyles : normalStyles} ${disabled ? disabledStyles : ''} ${icon ? 'pl-10' : ''} ${className}`}
            {...rest}
          />
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-red-500 mt-1"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

OrganizerInput.displayName = 'OrganizerInput';

export default OrganizerInput;
