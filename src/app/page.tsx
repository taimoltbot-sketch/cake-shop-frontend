import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF5F6]">
      <Hero />
      <ProductGrid />
      
      <footer className="py-12 bg-white/50 backdrop-blur-sm border-t border-rose-100 text-center text-rose-400 text-sm">
        <p className="font-serif italic text-lg mb-2">Cake Shop</p>
        <p>© 2024. Crafted with Love & Butter.</p>
      </footer>
    </main>
  );
}
