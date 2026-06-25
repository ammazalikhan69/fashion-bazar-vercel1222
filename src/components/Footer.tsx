import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-10 md:pt-14 pb-4 md:pb-6">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          {/* Brand Info */}
          <div>
            <Link href="/" className="font-serif text-2xl font-bold tracking-widest uppercase block mb-6">
              Fashion Bazar
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Defining modern luxury with curated collections for the discerning individual. Quality, elegance, and timeless style.
            </p>
            <div className="inline-block bg-white/10 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-white/20">
              Cash on Delivery Available
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/shop?category=men" className="hover:text-white transition-colors">Men's Collection</Link></li>
              <li><Link href="/shop?category=women" className="hover:text-white transition-colors">Women's Collection</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-white transition-colors">Accessories</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">Lookbook</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>123 Luxury Avenue, Suite 400</li>
              <li>Karachi, Pakistan</li>
              <li>support@fashionbazar.com</li>
              <li>WhatsApp: +92-300-1234567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm text-gray-500">
          <p>&copy; 2025 Fashion Bazar. All rights reserved.</p>
          <div className="flex gap-4 md:gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}