import React from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-secondary shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <ShoppingBag className="h-8 w-8 text-accent" />
            <span className="ml-2 text-xl font-bold text-accent">CakeShop</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-primary transition-colors">Home</a>
            <a href="#products" className="text-gray-700 hover:text-primary transition-colors">Products</a>
            <a href="#about" className="text-gray-700 hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">Contact</a>
            <button className="bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition-colors">
              Order Now
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary pb-4 px-4">
          <div className="flex flex-col space-y-2">
            <a href="#" className="text-gray-700 hover:text-primary py-2">Home</a>
            <a href="#products" className="text-gray-700 hover:text-primary py-2">Products</a>
            <a href="#about" className="text-gray-700 hover:text-primary py-2">About</a>
            <a href="#contact" className="text-gray-700 hover:text-primary py-2">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};
