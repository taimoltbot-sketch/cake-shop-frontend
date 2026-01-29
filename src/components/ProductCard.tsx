import React from 'react';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
  category: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ image, name, price, category }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-accent">
          {category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-primary font-bold text-xl">{price}</span>
          <button className="bg-secondary p-2 rounded-full text-accent hover:bg-accent hover:text-white transition-colors">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
