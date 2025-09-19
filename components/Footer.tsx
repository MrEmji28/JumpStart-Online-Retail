"use client";

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-xl px-3 py-1 rounded-lg">
                J
              </div>
              <span className="text-2xl font-bold text-white">JumpStart!</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted ecommerce partner for quality products, fast delivery, 
              and exceptional customer service.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 hover:text-blue-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 hover:text-blue-300 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 hover:text-pink-400 cursor-pointer transition-colors" />
              <Youtube className="h-6 w-6 hover:text-red-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-orange-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:text-orange-400 transition-colors">Careers</Link></li>
              <li><Link href="/press" className="hover:text-orange-400 transition-colors">Press</Link></li>
              <li><Link href="/blog" className="hover:text-orange-400 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Customer Service</h3>
            <ul className="space-y-3">
              <li><Link href="/help" className="hover:text-orange-400 transition-colors">Help Center</Link></li>
              <li><Link href="/returns" className="hover:text-orange-400 transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/shipping" className="hover:text-orange-400 transition-colors">Shipping Info</Link></li>
              <li><Link href="/track-order" className="hover:text-orange-400 transition-colors">Track Your Order</Link></li>
              <li><Link href="/size-guide" className="hover:text-orange-400 transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span>support@jumpstart.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span>123 Commerce St, City, State 12345</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-white font-medium mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-orange-400"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 JumpStart! All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}