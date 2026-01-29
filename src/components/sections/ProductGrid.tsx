"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const products = [
  {
    id: 1,
    name: "Rose Lychee Cake",
    price: "$45",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1000&auto=format&fit=crop",
    className: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    id: 2,
    name: "Matcha Crepe",
    price: "$38",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=1000&auto=format&fit=crop",
    className: "col-span-1 row-span-1",
  },
  {
    id: 3,
    name: "Berry Tart",
    price: "$12",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1000&auto=format&fit=crop",
    className: "col-span-1 row-span-1",
  },
  {
    id: 4,
    name: "Chocolate Fudge",
    price: "$50",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop",
    className: "col-span-1 md:col-span-2 row-span-1",
  },
];

export function ProductGrid() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif text-rose-950 mb-4"
        >
          Signature Collections
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-rose-600/80 max-w-xl mx-auto"
        >
          Discover our most loved creations, baked fresh daily with organic ingredients.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={cn("group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg", product.className)}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${product.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-70" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <div className="transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-2xl font-serif font-bold tracking-wide">{product.name}</h3>
                  <span className="text-xl font-light text-rose-200">{product.price}</span>
                </div>
                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <div className="flex text-yellow-400 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <button className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white hover:text-rose-500 transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
