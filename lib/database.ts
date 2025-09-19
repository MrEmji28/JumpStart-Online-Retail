import { supabase } from './supabase';
import { Product, CartItem, Order, Address } from '@/types';

// Products
export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      users:seller_id (name)
    `);
  
  if (error) throw error;
  return data;
};

export const getProductsByCategory = async (category: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category);
  
  if (error) throw error;
  return data;
};

export const createProduct = async (product: Omit<Product, 'id' | 'seller'>) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('products')
    .insert({
      ...product,
      seller_id: user?.id
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Cart
export const getCartItems = async () => {
  const { data, error } = await supabase
    .from('cart_items')
    .select(`
      *,
      products (*)
    `);
  
  if (error) throw error;
  return data;
};

export const addToCart = async (productId: number, quantity: number = 1) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('cart_items')
    .upsert({
      user_id: user?.id,
      product_id: productId,
      quantity
    }, {
      onConflict: 'user_id,product_id'
    });
  
  if (error) throw error;
  return data;
};

export const removeFromCart = async (productId: number) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', user?.id)
    .eq('product_id', productId);
  
  if (error) throw error;
};

// Orders
export const createOrder = async (items: CartItem[], total: number, addressId: number) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  // Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: user?.id,
      total,
      shipping_address_id: addressId
    })
    .select()
    .single();
  
  if (orderError) throw orderError;
  
  // Create order items
  const orderItems = items.map(item => ({
    order_id: order.id,
    product_id: item.id,
    quantity: item.quantity,
    price: item.price
  }));
  
  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);
  
  if (itemsError) throw itemsError;
  
  // Clear cart
  const { error: cartError } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', user?.id);
  
  if (cartError) throw cartError;
  
  return order;
};

export const getUserOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (*)
      ),
      addresses (*)
    `)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

// Addresses
export const getUserAddresses = async () => {
  const { data, error } = await supabase
    .from('addresses')
    .select('*')
    .order('is_default', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const createAddress = async (address: Omit<Address, 'id'>) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('addresses')
    .insert({
      ...address,
      user_id: user?.id
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};