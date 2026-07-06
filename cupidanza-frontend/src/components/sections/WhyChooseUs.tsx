import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Shield, Headphones, RefreshCw } from 'lucide-react';
import type { Feature } from '../../shared/types';

const WhyChooseUs: React.FC = () => {
  const features: Feature[] = [
    {
      id: '1',
      icon: 'truck',
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50. Fast and reliable delivery worldwide.',
    },
    {
      id: '2',
      icon: 'shield',
      title: 'Secure Payment',
      description: 'Your payment information is safe with our encrypted checkout system.',
    },
    {
      id: '3',
      icon: 'headphones',
      title: '24/7 Support',
      description: 'Our customer support team is available around the clock to help you.',
    },
    {
      id: '4',
      icon: 'refresh',
      title: 'Easy Returns',
      description: 'Not satisfied? Return within 30 days for a full refund, no questions asked.',
    },
  ];

  const iconMap: Record<string, React.ReactNode> = {
    truck: <Truck className="w-8 h-8" />,
    shield: <Shield className="w-8 h-8" />,
    headphones: <Headphones className="w-8 h-8" />,
    refresh: <RefreshCw className="w-8 h-8" />,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="section bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We're committed to providing you with the best shopping experience
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              className="text-center p-6 rounded-16 bg-secondary hover:shadow-lg transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4 text-accent">
                {iconMap[feature.icon]}
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
