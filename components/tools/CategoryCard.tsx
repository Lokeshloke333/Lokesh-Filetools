import React from "react";
import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

export interface CategoryData {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  shadow: string;
  status: "active" | "coming-soon";
}

interface CategoryCardProps {
  category: CategoryData;
  toolCount?: number;
  onClick?: () => void;
  href?: string;
}

export function CategoryCard({ category, toolCount = 0, onClick, href }: CategoryCardProps) {
  const Icon = category.icon;
  const isComingSoon = category.status === "coming-soon";

  const content = (
    <>
      {/* Large low-opacity background icon */}
      <div className="absolute top-0 right-0 p-6 opacity-10 transform translate-x-8 -translate-y-6 group-hover:scale-[1.2] group-hover:opacity-15 group-hover:-translate-x-4 transition-all duration-700 ease-out pointer-events-none">
        <Icon className="w-48 h-48" />
      </div>

      {/* Subtle glass top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Refined icon container */}
      <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-md relative z-10 shadow-[0_4px_12px_rgba(0,0,0,0.1)] group-hover:scale-110 group-hover:bg-white/25 transition-all duration-500">
        <Icon className="w-6 h-6 text-white" />
      </div>

      <h3 className="text-xl font-bold mb-1 relative z-10 tracking-tight">{category.title}</h3>
      <p className="text-white/80 text-[14px] leading-relaxed mb-4 flex-grow relative z-10 font-medium pr-4">{category.description}</p>

      {/* Refined footer with arrow interaction */}
      <div className="flex items-center justify-between mt-auto relative z-10 w-full pt-3 border-t border-white/10">
        <span className="bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold tracking-wide border border-white/10 shadow-sm">
          {isComingSoon ? "Coming Soon" : `${toolCount} Tools`}
        </span>
        <div className="w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
          <ArrowRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </div>
    </>
  );

  // Soft layered shadows: shadow-lg base, hovering adds xl and category shadow glow
  const className = `group text-left relative flex flex-col h-full p-5 sm:px-6 sm:py-5 rounded-[20px] bg-gradient-to-br ${category.gradient} text-white shadow-lg ${category.shadow} hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-2 transition-all duration-500 ease-out overflow-hidden border border-white/10 hover:border-white/20`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={className} type="button">
      {content}
    </button>
  );
}
