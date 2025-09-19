"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import Toast from '@/components/Toast';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent, userType: 'user' | 'seller') => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      setLoading(false);
      return;
    }
    
    const { data, error } = await signUp(formData.email, formData.password, formData.name, userType);
    
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    
    // Store user data for welcome page
    if (data.user) {
      const userData = {
        id: data.user.id,
        email: data.user.email,
        name: formData.name,
        is_seller: userType === 'seller'
      };
      localStorage.setItem('user', JSON.stringify(userData));
    }
    
    setToast({ message: 'Account created successfully! Welcome to JumpStart.', type: 'success' });
    router.push('/welcome');
    setLoading(false);
  };

  return (
    <>
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to JumpStart!
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Join JumpStart!</h1>
          <p className="text-gray-600 mt-2">Create your account and start your journey</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-xl px-3 py-1 rounded-lg">
                J
              </div>
              <span className="text-2xl font-bold text-gray-900">JumpStart!</span>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="user" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="user">Customer Account</TabsTrigger>
                <TabsTrigger value="seller">Seller Account</TabsTrigger>
              </TabsList>

              <TabsContent value="user">
                <form onSubmit={(e) => handleSubmit(e, 'user')} className="space-y-4">
                  {error && (
                    <div className="text-red-500 text-sm text-center">{error}</div>
                  )}
                  {success && (
                    <div className="text-green-500 text-sm text-center">{success}</div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="user-name">Full Name</Label>
                    <Input
                      id="user-name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="user-email">Email Address</Label>
                    <Input
                      id="user-email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="user-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="user-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required
                        className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="user-confirm-password">Confirm Password</Label>
                    <Input
                      id="user-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <input type="checkbox" id="terms" className="rounded mt-1" required />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      I agree to the{' '}
                      <Link href="/terms" className="text-orange-600 hover:text-orange-700">Terms of Service</Link>
                      {' '}and{' '}
                      <Link href="/privacy" className="text-orange-600 hover:text-orange-700">Privacy Policy</Link>
                    </label>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    {loading ? 'Creating Account...' : 'Create Customer Account'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="seller">
                <form onSubmit={(e) => handleSubmit(e, 'seller')} className="space-y-4">
                  {error && (
                    <div className="text-red-500 text-sm text-center">{error}</div>
                  )}
                  {success && (
                    <div className="text-green-500 text-sm text-center">{success}</div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="seller-name">Business/Store Name</Label>
                    <Input
                      id="seller-name"
                      type="text"
                      placeholder="Your Store Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="seller-email">Business Email</Label>
                    <Input
                      id="seller-email"
                      type="email"
                      placeholder="business@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="seller-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="seller-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required
                        className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="seller-confirm-password">Confirm Password</Label>
                    <Input
                      id="seller-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      required
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <input type="checkbox" id="seller-terms" className="rounded mt-1" required />
                    <label htmlFor="seller-terms" className="text-sm text-gray-600">
                      I agree to the{' '}
                      <Link href="/seller-terms" className="text-orange-600 hover:text-orange-700">Seller Agreement</Link>
                      {' '}and{' '}
                      <Link href="/privacy" className="text-orange-600 hover:text-orange-700">Privacy Policy</Link>
                    </label>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {loading ? 'Creating Account...' : 'Create Seller Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>

          <CardFooter className="text-center">
            <div className="w-full">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link href="/login" className="text-orange-600 hover:text-orange-700 font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
    </>
  );
}