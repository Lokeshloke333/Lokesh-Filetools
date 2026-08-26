"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import { Category } from "@/lib/navigation";

interface MegaMenuDropdownProps {
  category: Category;
  alignRight?: boolean;
}

export function MegaMenuDropdown({ category, alignRight }: MegaMenuDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const Icon = category.icon;

  // Determine if the current category is active based on the URL
  const isActiveCategory = pathname?.startsWith(`/tools/${category.title.split(' ')[0].toLowerCase()}`);

  const handleMouseEnter = () => setIsOpen(true);
  const handleMouseLeave = () => setIsOpen(false);
  const handleClick = () => setIsOpen(!isOpen);

  // Close on outside click or ESC key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Handle arrow key navigation inside dropdown
  const handleDropdownKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) return;

    const focusableElements = dropdownRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]');
    if (!focusableElements || focusableElements.length === 0) return;

    const elementsArray = Array.from(focusableElements);
    const currentIndex = elementsArray.findIndex(el => el === document.activeElement);

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % elementsArray.length;
      elementsArray[nextIndex]?.focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = currentIndex <= 0 ? elementsArray.length - 1 : currentIndex - 1;
      elementsArray[prevIndex]?.focus();
    }
  };

  const hasConversions = category.conversionItems && category.conversionItems.length > 0;

  const getTheme = (title: string) => {
    if (title.startsWith("Image")) return {
      bg: "bg-gradient-to-b from-[#FAF7FF] to-white/40",
      text: "text-purple-600",
      hoverBg: "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-purple-100",
      hoverText: "hover:text-purple-700",
      activeBg: "bg-white shadow-sm ring-1 ring-purple-100",
      activeText: "text-purple-700",
      focusRing: "focus:ring-purple-500/50"
    };
    if (title.startsWith("PDF")) return {
      bg: "bg-gradient-to-b from-[#FFF7F7] to-white/40",
      text: "text-red-600",
      hoverBg: "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-red-100",
      hoverText: "hover:text-red-700",
      activeBg: "bg-white shadow-sm ring-1 ring-red-100",
      activeText: "text-red-700",
      focusRing: "focus:ring-red-500/50"
    };
    if (title.startsWith("Video")) return {
      bg: "bg-gradient-to-b from-[#F5FAFF] to-white/40",
      text: "text-blue-600",
      hoverBg: "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-blue-100",
      hoverText: "hover:text-blue-700",
      activeBg: "bg-white shadow-sm ring-1 ring-blue-100",
      activeText: "text-blue-700",
      focusRing: "focus:ring-blue-500/50"
    };
    if (title.startsWith("Audio")) return {
      bg: "bg-gradient-to-b from-[#F6FFF8] to-white/40",
      text: "text-emerald-600",
      hoverBg: "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-emerald-100",
      hoverText: "hover:text-emerald-700",
      activeBg: "bg-white shadow-sm ring-1 ring-emerald-100",
      activeText: "text-emerald-700",
      focusRing: "focus:ring-emerald-500/50"
    };
    return {
      bg: "bg-slate-50",
      text: "text-slate-600",
      hoverBg: "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-slate-200",
      hoverText: "hover:text-slate-800",
      activeBg: "bg-white shadow-sm ring-1 ring-slate-200",
      activeText: "text-slate-800",
      focusRing: "focus:ring-slate-500/50"
    };
  };

  const theme = getTheme(category.title);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleDropdownKeyDown}
    >
      <button
        onClick={handleClick}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className={`flex items-center gap-1 text-sm font-semibold py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-2 ${
          isActiveCategory ? "text-blue-600" : "text-slate-700 hover:text-blue-600"
        }`}
      >
        <span>{category.title.split(' ')[0]}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className={`w-4 h-4 ${isActiveCategory ? 'text-blue-600' : 'text-slate-400'}`} />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[96px] left-1/2 -translate-x-1/2 origin-top bg-[rgba(255,255,255,0.95)] backdrop-blur-[40px] isolate rounded-[24px] shadow-2xl shadow-slate-400/20 border border-white/80 overflow-hidden z-50 flex flex-col w-[850px] lg:w-[960px] max-w-[95vw]"
            role="menu"
          >
            {/* Mega Menu Content */}
            <div className="p-6 md:p-8">
              
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100/60">
                <div className={`p-2.5 rounded-xl ${theme.bg} ${theme.text} shadow-sm ring-1 ring-inset ring-slate-100`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-xl tracking-tight">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium">
                    {category.items.length} tools available
                  </p>
                </div>
              </div>
              
              {/* Multi-column Tools Grid */}
              {category.items.length > 0 ? (
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-2">
                  {category.items.map((item) => {
                    const isItemActive = pathname === item.href;
                    const ItemIcon = item.icon;
                    return (
                      <li key={item.label} role="none">
                        <Link
                          href={item.comingSoon ? '#' : item.href}
                          prefetch={false}
                          role="menuitem"
                          className={`px-3 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                            item.comingSoon 
                              ? 'cursor-default opacity-60' 
                              : isItemActive 
                                ? `${theme.activeBg} ${theme.activeText}` 
                                : `hover:bg-slate-50/80 hover:shadow-sm ring-1 ring-transparent hover:ring-slate-100`
                          }`}
                          tabIndex={0}
                          onClick={() => setIsOpen(false)}
                        >
                          {ItemIcon && (
                            <div className={`shrink-0 transition-colors ${
                              isItemActive 
                                ? theme.text 
                                : 'text-slate-400 group-hover:text-blue-500'
                            }`}>
                              <ItemIcon className="w-4 h-4" />
                            </div>
                          )}
                          <div className="min-w-0 flex items-center gap-2">
                            <span className={`block font-semibold text-[13px] tracking-tight truncate transition-colors ${
                              isItemActive ? theme.text : 'text-slate-700 ' + theme.hoverText
                            }`}>
                              {item.label}
                            </span>
                            {item.comingSoon && (
                              <span className="text-[9px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                                Soon
                              </span>
                            )}
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-sm text-slate-400 italic py-4">
                  Features in development
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-slate-50/80 backdrop-blur-md border-t border-slate-200/50 p-4 px-8 flex justify-end items-center">
              <Link 
                href={`/alltools?category=${category.title.split(' ')[0].toLowerCase()}`}
                prefetch={false}
                className="text-[13px] font-bold text-blue-600 flex items-center gap-1.5 hover:text-blue-700 hover:underline transition-colors"
                onClick={() => setIsOpen(false)}
              >
                View All {category.title} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
