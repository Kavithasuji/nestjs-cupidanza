import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  label: string;
  status: 'pending' | 'active' | 'completed';
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`relative flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm transition-all duration-300 ${
                step.status === 'completed'
                  ? 'bg-success text-white'
                  : step.status === 'active'
                  ? 'bg-accent text-white shadow-lg'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step.status === 'completed' ? (
                <Check className="w-5 h-5" />
              ) : (
                step.id
              )}
            </motion.div>
            <span
              className={`ml-2 text-sm font-medium transition-all duration-300 ${
                step.status === 'active'
                  ? 'text-accent'
                  : step.status === 'completed'
                  ? 'text-success'
                  : 'text-gray-500'
              }`}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 mx-4 h-1 bg-gray-200 rounded-full">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: step.status === 'completed' ? '100%' : '0%' }}
                transition={{ duration: 0.5 }}
                className="h-full bg-success rounded-full"
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;
