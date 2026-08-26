"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { FeaturedCategories } from "./FeaturedCategories";
import { TOOLS } from "@/lib/tools";

export function ToolsHero() {
  const router = useRouter();

  // Calculate counts for categories
  const toolCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    TOOLS.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleSelectCategory = (cat: string) => {
    router.push(`/alltools?category=${cat.toLowerCase()}`, { scroll: false });

    // Smooth scroll to the results section after a short delay for state/URL to settle
    setTimeout(() => {
      const resultsSection = document.getElementById("all-tools-grid");
      if (resultsSection) {
        // Approximate offset for the sticky navbar and filter bar
        const y = resultsSection.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 pt-24 lg:pt-32 pb-12">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-purple-50/40 z-0 pointer-events-none" aria-hidden="true" />
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-400/5 rounded-full blur-[120px] z-0 pointer-events-none" aria-hidden="true" />
      
      {/* Subtle dotted connection pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle at center, #0f172a 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        aria-hidden="true"
      />

      {/* Floating abstract connecting lines behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] border border-blue-900/[0.02] rounded-[100px] -rotate-6 z-0 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] border border-indigo-900/[0.03] rounded-[80px] rotate-3 z-0 pointer-events-none" aria-hidden="true" />

      <Container className="relative z-10 flex flex-col items-center">
        
        {/* The 6 Premium Category Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-6xl relative"
        >
          {/* Subtle glow behind the grid to visually connect the categories */}
          <div className="absolute inset-0 bg-white/40 blur-3xl -z-10 rounded-full" />
          
          <FeaturedCategories onSelectCategory={handleSelectCategory} toolCounts={toolCounts} />
        </motion.div>

      </Container>
    </div>
  );
}
