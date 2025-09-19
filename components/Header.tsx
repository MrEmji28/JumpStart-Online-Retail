"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import CartDropdown from './CartDropdown';
import UserMenu from './UserMenu';

interface HeaderProps {
  onSearch: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState(0);

  useEffect(() => {
    const checkAuth = () => {
      const userData = localStorage.getItem('user');
      setIsLoggedIn(!!userData);
      
      if (userData) {
        const user = JSON.parse(userData);
        console.log('User data:', user); // Debug log
        console.log('User role:', user.role); // Debug log
        setUserRole(user.is_seller ? 'seller' : 'user');
      } else {
        setUserRole(null);
      }
      
      try {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(cart.reduce((sum: number, item: any) => sum + item.quantity, 0));
      } catch (error) {
        console.error('Error loading cart:', error);
        setCartItems(0);
      }
    };
    
    checkAuth();
    
    // Listen for storage changes to update auth state
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-xl px-3 py-1 rounded-lg">
              J
            </div>
            <span className="text-2xl font-bold text-gray-900">JumpStart!</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search for products, brands, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border-2 border-orange-200 focus:border-orange-500 rounded-lg"
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Navigation - Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            {isLoggedIn && userRole === 'seller' && (
              <Link href="/seller/dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-orange-600">
                  Seller Dashboard
                </Button>
              </Link>
            )}
            {!isLoggedIn ? (
              <div className="flex space-x-4">
                <Link href="/login">
                  <Button variant="ghost" className="text-gray-700 hover:text-orange-600">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                    Sign Up
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-green-700 font-medium">Online</span>
                </div>
                <CartDropdown />
                <UserMenu />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Search Bar - Mobile */}
        <form onSubmit={handleSearch} className="md:hidden py-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-2 border-2 border-orange-200 focus:border-orange-500 rounded-lg"
            />
            <Button
              type="submit"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {isLoggedIn && userRole === 'seller' && (
                <Link href="/seller/dashboard" className="text-gray-700 hover:text-orange-600 py-2">
                  Seller Dashboard
                </Link>
              )}
              {!isLoggedIn ? (
                <>
                  <Link href="/login" className="text-gray-700 hover:text-orange-600 py-2">
                    Login
                  </Link>
                  <Link href="/register" className="text-gray-700 hover:text-orange-600 py-2">
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <div className="flex items-center space-x-2 py-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-700 font-medium">Online</span>
                  </div>
                  <Link href="/cart" className="flex items-center text-gray-700 hover:text-orange-600 py-2">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Cart ({cartItems})
                  </Link>
                  <Link href="/profile" className="text-gray-700 hover:text-orange-600 py-2">
                    Profile
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}