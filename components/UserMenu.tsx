"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Settings, LogOut, Package, Heart } from 'lucide-react';

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = '/';
  };

  if (!user) return null;

  return (
    <div className="relative">
      <Button
        variant="ghost"
        className="p-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Avatar className="h-8 w-8">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>
            {user.name?.charAt(0)?.toUpperCase() || 'U'}
          </AvatarFallback>
        </Avatar>
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-200">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-xs text-orange-600 capitalize">{user.is_seller ? 'Seller' : 'Customer'} Account</p>
          </div>

          <div className="py-2">
            <Link href="/profile">
              <Button variant="ghost" className="w-full justify-start px-4 py-2">
                <User className="h-4 w-4 mr-3" />
                My Profile
              </Button>
            </Link>
            
            <Link href="/orders">
              <Button variant="ghost" className="w-full justify-start px-4 py-2">
                <Package className="h-4 w-4 mr-3" />
                My Orders
              </Button>
            </Link>
            
            <Link href="/wishlist">
              <Button variant="ghost" className="w-full justify-start px-4 py-2">
                <Heart className="h-4 w-4 mr-3" />
                Wishlist
              </Button>
            </Link>
            
            {user.is_seller && (
              <>
                <Link href="/seller/dashboard">
                  <Button variant="ghost" className="w-full justify-start px-4 py-2">
                    <Settings className="h-4 w-4 mr-3" />
                    Seller Dashboard
                  </Button>
                </Link>
                <Link href="/seller/add-product">
                  <Button variant="ghost" className="w-full justify-start px-4 py-2">
                    <Package className="h-4 w-4 mr-3" />
                    Add Product
                  </Button>
                </Link>
              </>
            )}
            
            {!user.is_seller && (
              <Link href="/register">
                <Button variant="ghost" className="w-full justify-start px-4 py-2">
                  <Settings className="h-4 w-4 mr-3" />
                  Become a Seller
                </Button>
              </Link>
            )}

            <div className="border-t border-gray-200 mt-2 pt-2">
              <Button
                variant="ghost"
                className="w-full justify-start px-4 py-2 text-red-600 hover:text-red-700"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-3" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}