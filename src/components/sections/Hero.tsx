"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1626803775151-61d756612fcd?q=80&w=3270&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-black/20" /> {/* Slight dim */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#FAF5F6]" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm tracking-widest uppercase mb-4"
        >
          Est. 2024
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-lg tracking-tight"
        >
          Sweet <span className="italic text-rose-200">Perfection</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto drop-shadow-md leading-relaxed"
        >
          Handcrafted artisanal cakes designed to turn moments into memories. Experience the art of baking.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex gap-4 justify-center"
        >
          <Button size="lg" className="bg-white text-rose-500 hover:bg-rose-50 border-none shadow-2xl">
            Order Now
          </Button>
          <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/20 hover:text-white backdrop-blur-sm">
            View Menu
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
