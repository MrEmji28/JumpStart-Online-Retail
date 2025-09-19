"use client";

import { useState, useEffect, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import { Product } from '@/types';

const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 4499.50,
    originalPrice: 6499.50,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
    seller: "TechZone Store",
    rating: 4.5,
    reviews: 1250,
    category: "Electronics",
    description: "Premium wireless headphones with noise cancellation"
  },
  {
    id: 2,
    name: "Summer Cotton T-Shirt",
    price: 1249.50,
    originalPrice: 1999.50,
    image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
    seller: "Fashion Hub",
    rating: 4.3,
    reviews: 856,
    category: "Fashion",
    description: "Comfortable cotton t-shirt for everyday wear"
  },
  {
    id: 3,
    name: "Smartphone Pro Max",
    price: 44999.50,
    originalPrice: 49999.50,
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
    seller: "Mobile World",
    rating: 4.7,
    reviews: 2100,
    category: "Electronics",
    description: "Latest smartphone with advanced camera system"
  },
  {
    id: 4,
    name: "Leather Crossbody Bag",
    price: 3299.50,
    originalPrice: 4299.50,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
    seller: "Style Accessories",
    rating: 4.4,
    reviews: 432,
    category: "Fashion",
    description: "Premium leather bag perfect for daily use"
  },
  {
    id: 5,
    name: "Fitness Smartwatch",
    price: 9999.50,
    originalPrice: 12499.50,
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
    seller: "FitTech",
    rating: 4.6,
    reviews: 987,
    category: "Electronics",
    description: "Advanced fitness tracking with heart rate monitor"
  },
  {
    id: 6,
    name: "Wireless Gaming Mouse",
    price: 2499.50,
    originalPrice: 3499.50,
    image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg",
    seller: "GameGear Pro",
    rating: 4.2,
    reviews: 654,
    category: "Electronics",
    description: "High-precision gaming mouse with RGB lighting"
  }
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    setProducts(sampleProducts);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Header onSearch={setSearchQuery} />
      <HeroSection />
      <CategorySection onCategorySelect={setSelectedCategory} selectedCategory={selectedCategory} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {selectedCategory === 'All' ? 'Featured Products' : `${selectedCategory} Products`}
          </h2>
          <p className="text-gray-600">{filteredProducts.length} products found</p>
        </div>
        
        <ProductGrid products={filteredProducts} />
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No products found matching your criteria</p>
            <p className="text-gray-500 mt-2">Try adjusting your search or category filter</p>
          </div>
        )}
      </div>
      
      <Footer />
    </main>
  );
}