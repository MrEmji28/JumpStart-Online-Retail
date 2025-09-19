"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
  Plus, 
  Eye, 
  Edit, 
  Trash2,
  BarChart3,
  Users
} from 'lucide-react';
import { Product } from '@/types';

export default function SellerDashboard() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        
        // Allow access to dashboard for all logged in users
      } else {
        window.location.href = '/login';
        return;
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      window.location.href = '/login';
      return;
    }

    // Load seller's products (mock data)
    const mockProducts: Product[] = [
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
        description: "Premium wireless headphones with noise cancellation",
        stock: 45
      },
      {
        id: 2,
        name: "Gaming Mouse Pro",
        price: 2499.50,
        originalPrice: 3499.50,
        image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg",
        seller: "TechZone Store",
        rating: 4.2,
        reviews: 654,
        category: "Electronics",
        description: "High-precision gaming mouse with RGB lighting",
        stock: 23
      }
    ];
    setProducts(mockProducts);
  }, []);

  if (!user) return null;

  const stats = [
    { title: 'Total Products', value: '24', icon: Package, color: 'text-blue-600' },
    { title: 'Total Revenue', value: '₱642,350', icon: DollarSign, color: 'text-green-600' },
    { title: 'Orders Today', value: '18', icon: ShoppingCart, color: 'text-orange-600' },
    { title: 'Growth Rate', value: '+23%', icon: TrendingUp, color: 'text-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Seller Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}!</p>
            </div>
            <div className="flex space-x-4">
              <Link href="/">
                <Button variant="outline">
                  Back to Store
                </Button>
              </Link>
              <Link href="/seller/add-product">
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <Card key={stat.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <IconComponent className={`h-10 w-10 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>My Products</CardTitle>
                    <CardDescription>Manage your product inventory</CardDescription>
                  </div>
                  <Link href="/seller/add-product">
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.category}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-lg font-bold text-orange-600">
                              ₱{product.price.toFixed(2)}
                            </span>
                            <Badge variant={product.stock && product.stock > 0 ? "default" : "destructive"}>
                              Stock: {product.stock || 0}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Analytics */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/seller/add-product">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Product
                  </Button>
                </Link>
                <Link href="/seller/orders">
                  <Button variant="outline" className="w-full justify-start">
                    <Package className="h-4 w-4 mr-2" />
                    View Orders
                  </Button>
                </Link>
                <Link href="/seller/analytics">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
                <Link href="/seller/customers">
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Customer Reviews
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">New order received</span>
                    <span className="text-green-600 font-medium">+₱4,499.50</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Product review added</span>
                    <span className="text-yellow-600">★★★★★</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Inventory low warning</span>
                    <span className="text-red-600 font-medium">5 items</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Payment processed</span>
                    <span className="text-green-600 font-medium">+₱7,499.50</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}