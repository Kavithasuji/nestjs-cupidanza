import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

interface OrganizerTextareaProps {
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  className?: string;
  name?: string;
}

const OrganizerTextarea = forwardRef<HTMLTextAreaElement, OrganizerTextareaProps>(
  (
    {
      label,
      placeholder,
      error,
      disabled = false,
      required = false,
      rows = 4,
      className = '',
      ...rest
    },
    ref
  ) => {
    const baseStyles = 'w-full px-4 py-3 rounded-12 border-2 font-medium transition-all duration-300 outline-none resize-none';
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
        <motion.textarea
          whileFocus={{ scale: 1.01 }}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          rows={rows}
          ref={ref}
          className={`${baseStyles} ${error ? errorStyles : normalStyles} ${disabled ? disabledStyles : ''} ${className}`}
          {...rest}
        />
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

OrganizerTextarea.displayName = 'OrganizerTextarea';

export default OrganizerTextarea;
