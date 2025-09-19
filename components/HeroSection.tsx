"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Truck, Shield, Headphones } from 'lucide-react';

export default function HeroSection() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setUserRole(user.role);
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Your Shopping
              <span className="block text-yellow-300">Journey Starts</span>
              <span className="block">Here!</span>
            </h1>
            
            <p className="text-lg text-orange-100">
              Discover millions of products from trusted sellers worldwide. 
              Best prices, fastest delivery, guaranteed quality.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <Button 
                  size="lg" 
                  className="bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-4 text-lg group"
                >
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              {(!isLoggedIn || userRole === 'seller') && (
                <Link href="/seller/register">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-white bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-4 text-lg"
                  >
                    Become a Seller
                  </Button>
                </Link>
              )}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
              <h3 className="text-2xl font-bold mb-6">Why Choose JumpStart?</h3>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Fast Delivery</h4>
                  <p className="text-orange-100">Same-day & next-day delivery available</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Buyer Protection</h4>
                  <p className="text-orange-100">100% secure transactions & refunds</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Headphones className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">24/7 Support</h4>
                  <p className="text-orange-100">Expert help whenever you need it</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative">
        <svg 
          className="w-full h-6" 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M0 120L48 105C96 90 192 60 288 45C384 30 480 30 576 37.5C672 45 768 60 864 67.5C960 75 1056 75 1152 67.5C1248 60 1344 45 1392 37.5L1440 30V120H0Z" 
            fill="#f9fafb"
          />
        </svg>
      </div>
    </section>
  );
}