"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ShoppingBag, Store, User, ArrowRight } from 'lucide-react';

export default function WelcomePage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const isSeller = user.is_seller;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              Welcome to JumpStart, {user.name}!
            </CardTitle>
            <p className="text-gray-600 mt-2">
              {isSeller ? 'Your seller account is ready. Start building your business today!' : 'Your customer account is ready. Start shopping amazing products!'}
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {isSeller ? (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-orange-200 hover:border-orange-400 transition-colors">
                    <CardContent className="p-4 text-center">
                      <Store className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Seller Dashboard</h3>
                      <p className="text-sm text-gray-600">Manage your products and orders</p>
                    </CardContent>
                  </Card>
                  <Card className="border-blue-200 hover:border-blue-400 transition-colors">
                    <CardContent className="p-4 text-center">
                      <ShoppingBag className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Add Products</h3>
                      <p className="text-sm text-gray-600">Start listing your first product</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/seller/dashboard" className="flex-1">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                      Go to Dashboard
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/seller/add-product" className="flex-1">
                    <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                      Add First Product
                    </Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-blue-200 hover:border-blue-400 transition-colors">
                    <CardContent className="p-4 text-center">
                      <ShoppingBag className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold">Browse Products</h3>
                      <p className="text-sm text-gray-600">Discover amazing products</p>
                    </CardContent>
                  </Card>
                  <Card className="border-green-200 hover:border-green-400 transition-colors">
                    <CardContent className="p-4 text-center">
                      <User className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <h3 className="font-semibold">My Profile</h3>
                      <p className="text-sm text-gray-600">Manage your account</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/" className="flex-1">
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                      Start Shopping
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/profile" className="flex-1">
                    <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                      View Profile
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}