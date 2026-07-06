import React from 'react';
import { motion } from 'framer-motion';
import type { Product } from '../../shared/types';
import ProductCard from '../common/ProductCard';

const TrendingProducts: React.FC = () => {
  const products: Product[] = [
    {
      id: '1',
      name: 'Classic White Sneakers',
      price: 89.99,
      originalPrice: 129.99,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop',
      category: 'Footwear',
      rating: 4.8,
      reviews: 234,
      badge: 'sale',
    },
    {
      id: '2',
      name: 'Leather Crossbody Bag',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop',
      category: 'Accessories',
      rating: 4.9,
      reviews: 189,
      badge: 'new',
    },
    {
      id: '3',
      name: 'Silk Blend Scarf',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=800&fit=crop',
      category: 'Accessories',
      rating: 4.7,
      reviews: 156,
    },
    {
      id: '4',
      name: 'Minimalist Watch',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop',
      category: 'Accessories',
      rating: 4.9,
      reviews: 312,
      badge: 'trending',
    },
    {
      id: '5',
      name: 'Slim Fit Jeans',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
      category: 'Bottoms',
      rating: 4.6,
      reviews: 98,
    },
    {
      id: '6',
      name: 'Cashmere Sweater',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop',
      category: 'Tops',
      rating: 4.8,
      reviews: 145,
      badge: 'new',
    },
    {
      id: '7',
      name: 'Aviator Sunglasses',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
      category: 'Accessories',
      rating: 4.7,
      reviews: 267,
    },
    {
      id: '8',
      name: 'Linen Blazer',
      price: 189.99,
      originalPrice: 229.99,
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
      category: 'Outerwear',
      rating: 4.8,
      reviews: 178,
      badge: 'sale',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const handleAddToCart = (product: Product) => {
    console.log('Added to cart:', product.name);
  };

  const handleWishlist = (product: Product) => {
    console.log('Added to wishlist:', product.name);
  };

  return (
    <section id="products" className="section bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Trending Products
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover what's hot right now - our most loved and sought-after items
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard
                product={product}
                onAddToCart={handleAddToCart}
                onWishlist={handleWishlist}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrendingProducts;
