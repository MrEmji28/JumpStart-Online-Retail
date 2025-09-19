"use client";

import { Smartphone, Shirt, Home, Gamepad2, BookOpen, Heart } from 'lucide-react';

const categories = [
  { name: 'All', icon: null, color: 'bg-gray-500' },
  { name: 'Electronics', icon: Smartphone, color: 'bg-blue-500' },
  { name: 'Fashion', icon: Shirt, color: 'bg-pink-500' },
  { name: 'Home & Garden', icon: Home, color: 'bg-green-500' },
  { name: 'Sports', icon: Gamepad2, color: 'bg-purple-500' },
  { name: 'Books', icon: BookOpen, color: 'bg-yellow-500' },
  { name: 'Health', icon: Heart, color: 'bg-red-500' },
];

interface CategorySectionProps {
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

export default function CategorySection({ onCategorySelect, selectedCategory }: CategorySectionProps) {
  return (
    <section className="bg-white py-12 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
        
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            const isSelected = selectedCategory === category.name;
            
            return (
              <button
                key={category.name}
                onClick={() => onCategorySelect(category.name)}
                className={`flex flex-col items-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                  isSelected 
                    ? 'bg-orange-50 border-2 border-orange-500 shadow-lg' 
                    : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                }`}
              >
                <div className={`${category.color} p-4 rounded-full mb-3 transition-transform duration-300 ${
                  isSelected ? 'scale-110' : ''
                }`}>
                  {IconComponent ? (
                    <IconComponent className="h-6 w-6 text-white" />
                  ) : (
                    <div className="h-6 w-6 bg-white rounded-full"></div>
                  )}
                </div>
                <span className={`text-sm font-medium text-center ${
                  isSelected ? 'text-orange-600' : 'text-gray-700'
                }`}>
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}