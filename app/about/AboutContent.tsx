"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/section-header";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ArrowRight,
  FileText,
  ImageIcon,
  Video,
  Music,
  Sparkles,
  Wrench,
  Globe,
  Layout,
  Briefcase,
  GraduationCap,
  User,
  ShieldCheck,
  CheckCircle2,
  Zap,
  MousePointerClick,
  Download,
  Upload,
  Search,
  Shuffle
} from "lucide-react";

export function AboutContent() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <main className="min-h-screen flex flex-col bg-white relative overflow-hidden">
      <Navbar />

      {/* 1. HERO SECTION - Split Layout */}
      <section className="relative pt-[140px] pb-16 md:pt-[180px] md:pb-24 overflow-hidden">
        {/* Subtle background gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute -left-[10%] top-[0%] w-[40%] h-[60%] bg-blue-600/[0.03] rounded-full blur-[120px]"></div>
          <div className="absolute right-[5%] top-[20%] w-[35%] h-[50%] bg-purple-600/[0.04] rounded-full blur-[130px]"></div>
        </div>

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="flex flex-col items-start text-left max-w-2xl"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-4 mb-3 justify-start">
                <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 whitespace-nowrap">
                  ABOUT FILEINATOR
                </span>
                <div className="h-[1px] w-8 md:w-12 bg-gradient-to-l from-transparent to-purple-500/30"></div>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-[56px] font-bold text-slate-900 leading-[1.1] tracking-tight mb-6">
                Everything You Need to <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Work With Your Files</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 mb-4 leading-relaxed">
                Fileinator is an all-in-one online file toolkit designed to make everyday file tasks faster, simpler, and more accessible.
              </motion.p>

              <motion.p variants={itemVariants} className="text-base text-slate-500 mb-10 leading-relaxed max-w-[90%]">
                Compress, convert, edit, merge, split, optimize, and transform your files — all from one place.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <Button size="lg" className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full px-8 w-full sm:w-auto h-[56px] text-[17px] font-bold shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden" asChild>
                  <Link href="/alltools">
                    <span className="relative z-10 flex items-center">
                      Explore All Tools
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out z-0" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Visual - Premium Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden md:block h-[500px] w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-purple-50 rounded-[40px] border border-slate-100/50 shadow-inner overflow-hidden">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl" />

                {/* Center Core */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  {/* Subtle Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/15 to-purple-500/15 rounded-[28px] blur-2xl scale-125" />

                  {/* Logo Container */}
                  <div className="w-36 h-36 bg-white rounded-[28px] shadow-2xl shadow-blue-900/10 border border-slate-100/80 flex items-center justify-center relative">
                    <img src="/logo.svg" alt="Fileinator" className="w-[110px] h-auto object-contain" />
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[15%] left-[15%] w-20 h-20 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center z-10">
                  <FileText className="w-8 h-8 text-red-500" />
                </motion.div>

                <motion.div animate={{ y: [15, -15, 15] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-[20%] right-[20%] w-16 h-16 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center z-10">
                  <ImageIcon className="w-7 h-7 text-purple-500" />
                </motion.div>

                <motion.div animate={{ y: [-15, 15, -15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-[20%] left-[25%] w-16 h-16 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center z-10">
                  <Video className="w-7 h-7 text-blue-500" />
                </motion.div>

                <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} className="absolute bottom-[15%] right-[15%] w-20 h-20 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center z-10">
                  <Sparkles className="w-8 h-8 text-fuchsia-500" />
                </motion.div>

                {/* Connecting subtle dashed lines via SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M25,25 L50,50 M75,30 L50,50 M30,75 L50,50 M80,80 L50,50" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2,4" fill="none" />
                </svg>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. WHAT IS FILEINATOR? */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="order-2 lg:order-1"
            >
              <motion.div variants={itemVariants}>
                <SectionHeader
                  eyebrow="Introduction"
                  title="What is Fileinator?"
                  align="left"
                  className="!mb-6"
                />
              </motion.div>
              <motion.h3 variants={itemVariants} className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug mb-6 tracking-tight">
                One place for everyday file tasks.
              </motion.h3>
              <motion.p variants={itemVariants} className="text-base text-slate-600 leading-[1.8] mb-5 max-w-[95%]">
                Fileinator is a comprehensive online file toolkit built to simplify everyday file processing. Instead of switching between multiple websites for different tasks, Fileinator brings useful file tools together in one convenient platform.
              </motion.p>
              <motion.p variants={itemVariants} className="text-base text-slate-600 leading-[1.8] mb-10 max-w-[95%]">
                We bring PDF, image, video, audio and AI-powered tools together in one simple workspace, so you don't have to search for a different tool every time you need to work with a file.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Link href="/alltools" className="inline-flex items-center px-6 py-3 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 font-semibold hover:bg-slate-50 hover:border-blue-200 hover:text-blue-600 transition-all group duration-300 hover:-translate-y-0.5 hover:shadow">
                  See all capabilities
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Visual Bento */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 relative w-full min-h-[400px] flex items-center justify-center p-6 md:p-10 bg-white border border-slate-200/60 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden"
            >
              {/* Subtle grid lines in background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:32px_32px] opacity-100" />

              {/* Central Connection Lines (Decorative) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40 text-slate-200" fill="none">
                <path d="M 33% 10% L 33% 90% M 66% 10% L 66% 90% M 10% 50% L 90% 50%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

              {/* Central visual cue */}
              {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 shadow-sm z-20 hidden md:flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-black tracking-[0.15em] uppercase text-slate-400">Workspace</span>
              </div> */}

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
                {[
                  { icon: FileText, label: "PDF", color: "text-red-500", bg: "bg-red-50", hoverBorder: "hover:border-red-200", hoverShadow: "hover:shadow-red-500/10", delay: 0 },
                  { icon: ImageIcon, label: "Images", color: "text-purple-500", bg: "bg-purple-50", hoverBorder: "hover:border-purple-200", hoverShadow: "hover:shadow-purple-500/10", delay: 0.1 },
                  { icon: Video, label: "Video", color: "text-blue-500", bg: "bg-blue-50", hoverBorder: "hover:border-blue-200", hoverShadow: "hover:shadow-blue-500/10", delay: 0.2 },
                  { icon: Music, label: "Audio", color: "text-orange-500", bg: "bg-orange-50", hoverBorder: "hover:border-orange-200", hoverShadow: "hover:shadow-orange-500/10", delay: 0.3 },
                  { icon: Sparkles, label: "AI", color: "text-fuchsia-500", bg: "bg-fuchsia-50", hoverBorder: "hover:border-fuchsia-200", hoverShadow: "hover:shadow-fuchsia-500/10", delay: 0.4 },
                  { icon: Layout, label: "Docs", color: "text-emerald-500", bg: "bg-emerald-50", hoverBorder: "hover:border-emerald-200", hoverShadow: "hover:shadow-emerald-500/10", delay: 0.5 },
                ].map((item, i) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + item.delay }}
                    key={i}
                    className={`flex flex-col items-center justify-center py-8 px-4 rounded-[28px] border border-slate-100 bg-white/90 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 ${item.hoverBorder} hover:shadow-xl ${item.hoverShadow} group cursor-default relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`relative z-10 w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-opacity-80 border border-transparent group-hover:border-white/50`}>
                      <item.icon className={`w-7 h-7 ${item.color} transition-transform duration-300`} />
                    </div>
                    <span className="relative z-10 font-bold text-slate-700 text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 3. THE PROBLEM - Before & After Story */}
      <section className="py-24 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <SectionHeader
              eyebrow="The Problem"
              title="Too Many Tools. One Simple Solution."
              description="Working with files often means switching between different websites and applications for different tasks. Fileinator brings those everyday tools together in one place."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-stretch justify-center max-w-5xl mx-auto relative px-4 sm:px-6"
          >
            {/* Before */}
            <div className="flex-1 bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 md:p-10 transition-all duration-300 hover:bg-slate-100/80 hover:border-slate-300 group z-10 relative overflow-hidden">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                <Shuffle className="w-4 h-4 text-slate-400" /> BEFORE
              </div>
              <ul className="space-y-6">
                {[
                  "Multiple different websites",
                  "Multiple paid subscriptions",
                  "Clunky interfaces",
                  "Constant switching"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-500 font-medium text-[15px] sm:text-base">
                    <div className="w-6 h-6 rounded-full bg-slate-200/70 flex items-center justify-center shrink-0 group-hover:bg-slate-200 transition-colors duration-300">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </div>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Transition Indicator (Desktop) */}
            <div className="hidden lg:flex flex-col items-center justify-center z-20 px-6">
              <div className="bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm z-10 -mb-[9px] text-[10px] font-black tracking-[0.2em] uppercase text-blue-600 relative flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Simplify
              </div>
              <div className="h-0.5 w-24 bg-gradient-to-r from-slate-200 via-blue-200 to-blue-500 rounded-full relative" />
            </div>

            {/* Transition Indicator (Mobile) */}
            <div className="flex lg:hidden flex-col items-center justify-center py-6 z-20">
              <div className="bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm z-10 -mb-[9px] text-[10px] font-black tracking-[0.2em] uppercase text-blue-600 relative flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Simplify
              </div>
              <div className="w-0.5 h-16 bg-gradient-to-b from-slate-200 via-blue-200 to-blue-500 rounded-full relative" />
            </div>

            {/* After (Fileinator Hero) */}
            <div className="flex-1 bg-gradient-to-br from-blue-50/80 to-indigo-50/50 border border-blue-100/80 rounded-[32px] p-8 md:p-10 shadow-lg shadow-blue-900/5 relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-900/10 group z-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/10 transition-colors duration-500" />

              <div className="text-[11px] font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-8 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" /> WITH FILEINATOR
              </div>

              <ul className="space-y-6 relative z-10">
                {[
                  "One unified toolkit",
                  "Free to use",
                  "Clean, simple workspace",
                  "Everything in one place"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-800 font-bold text-[15px] sm:text-[17px] group/item">
                    <div className="w-7 h-7 rounded-full bg-blue-100/60 flex items-center justify-center text-blue-600 shrink-0 group-hover/item:scale-110 group-hover/item:bg-blue-100 transition-all duration-300 border border-blue-200/50">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                    </div>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 4. WHAT YOU CAN DO - Premium Bento Grid */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <SectionHeader
              eyebrow="Capabilities"
              title="One Toolkit. Many File Tasks."
              className="!mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* 1. PDF Tools */}
              <Link href="/alltools?category=pdf" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-red-300 hover:shadow-[0_10px_40px_rgb(239,68,68,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                {/* Subtle Background Visual */}
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-red-600" fill="currentColor">
                    <rect x="20" y="20" width="40" height="50" rx="4" transform="rotate(-15 40 45)" opacity="0.5" />
                    <rect x="30" y="25" width="40" height="50" rx="4" transform="rotate(-5 50 50)" opacity="0.8" />
                    <rect x="40" y="30" width="40" height="50" rx="4" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-red-50/50 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-red-100 transition-colors duration-500 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mb-5 border border-red-100 group-hover:bg-red-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-500/30 transition-all duration-300 text-red-500">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">PDF Tools</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Compress, merge, split, convert, edit, and optimize PDF documents.</p>

                  <div className="inline-flex items-center text-red-600 font-semibold group-hover:text-red-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* 2. Image Tools (Medium) */}
              <Link href="/alltools?category=image" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-purple-300 hover:shadow-[0_10px_40px_rgb(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-purple-600" fill="currentColor">
                    <rect x="20" y="20" width="25" height="25" rx="4" />
                    <rect x="55" y="20" width="25" height="25" rx="4" opacity="0.7" />
                    <rect x="20" y="55" width="25" height="25" rx="4" opacity="0.4" />
                    <rect x="55" y="55" width="25" height="25" rx="4" opacity="0.9" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-purple-50/50 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-purple-100 transition-colors duration-500 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center mb-5 border border-purple-100 group-hover:bg-purple-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all duration-300 text-purple-500">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Image Tools</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Resize, compress, convert, and optimize images.</p>
                  <div className="inline-flex items-center text-purple-600 font-semibold group-hover:text-purple-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* 3. Video Tools (Medium) */}
              <Link href="/alltools?category=video" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-blue-300 hover:shadow-[0_10px_40px_rgb(59,130,246,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-blue-600" fill="currentColor">
                    <rect x="15" y="25" width="70" height="50" rx="6" />
                    <polygon points="45,40 45,60 60,50" fill="white" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-50/50 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-blue-100 transition-colors duration-500 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-5 border border-blue-100 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300 text-blue-500">
                    <Video className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Video Tools</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Work with common video formats and perform everyday video tasks.</p>
                  <div className="inline-flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* 4. AI Tools */}
              <Link href="/alltools?category=ai" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-fuchsia-300 hover:shadow-[0_10px_40px_rgb(217,70,239,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-fuchsia-600" fill="currentColor">
                    <path d="M50,15 L53,38 L75,40 L55,52 L60,75 L45,60 L20,65 L35,48 L25,25 L45,35 Z" opacity="0.8" />
                    <circle cx="75" cy="25" r="5" opacity="0.5" />
                    <circle cx="20" cy="80" r="4" opacity="0.4" />
                    <circle cx="85" cy="70" r="6" opacity="0.6" />
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 w-[200px] h-[200px] bg-fuchsia-50/50 rounded-full blur-[60px] -mr-10 -mb-10 group-hover:bg-fuchsia-100 transition-colors duration-500 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-fuchsia-50 flex items-center justify-center mb-5 border border-fuchsia-100 group-hover:bg-fuchsia-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-fuchsia-500/30 transition-all duration-300 text-fuchsia-500">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">AI Tools</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Use AI-powered tools for intelligent file and image processing.</p>

                  <div className="inline-flex items-center text-fuchsia-600 font-semibold group-hover:text-fuchsia-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* 5. Audio Tools */}
              <Link href="/alltools?category=audio" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-orange-300 hover:shadow-[0_10px_40px_rgb(249,115,22,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-orange-600" fill="currentColor">
                    <rect x="15" y="45" width="8" height="10" rx="4" />
                    <rect x="30" y="30" width="8" height="40" rx="4" opacity="0.8" />
                    <rect x="45" y="15" width="8" height="70" rx="4" opacity="0.6" />
                    <rect x="60" y="35" width="8" height="30" rx="4" opacity="0.7" />
                    <rect x="75" y="40" width="8" height="20" rx="4" opacity="0.9" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-orange-50/50 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-orange-100 transition-colors duration-500 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-5 border border-orange-100 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/30 transition-all duration-300 text-orange-500">
                    <Music className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Audio Tools</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Convert, compress, and process common audio files.</p>

                  <div className="inline-flex items-center text-orange-600 font-semibold group-hover:text-orange-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* 6. Utilities (Medium) */}
              <Link href="/alltools" className="group relative bg-white rounded-[24px] p-8 border border-slate-200 hover:border-emerald-300 hover:shadow-[0_10px_40px_rgb(16,185,129,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[280px]">
                <div className="absolute right-0 bottom-0 w-48 h-48 pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 translate-x-8 translate-y-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-600" fill="currentColor">
                    <circle cx="30" cy="30" r="12" opacity="0.8" />
                    <circle cx="70" cy="30" r="12" opacity="0.5" />
                    <circle cx="50" cy="70" r="12" opacity="0.9" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-emerald-50/50 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-emerald-100 transition-colors duration-500 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 border border-emerald-100 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-500/30 transition-all duration-300 text-emerald-500">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Utilities</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-4 flex-grow">Useful tools for everyday digital tasks.</p>
                  <div className="inline-flex items-center text-emerald-600 font-semibold group-hover:text-emerald-700">
                    Explore <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 5. BUILT TO MAKE FILE WORK SIMPLER */}
      <section className="py-16 bg-[#050814] relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-900/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-fuchsia-900/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Subtle noise/texture */}
        <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="max-w-6xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-12 items-center lg:items-center relative z-10">

              {/* LEFT SIDE - Heading & Content */}
              <div className="w-full lg:w-[40%] flex flex-col items-start text-left shrink-0 relative">
                {/* Subtle blue/purple glow behind heading */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none -z-10" />

                <SectionHeader
                  eyebrow="Our Principles"
                  title="Built to Make File Work Simpler"
                  description="File tasks should not require complicated software or a collection of different websites. Fileinator brings frequently needed file operations into one simple, easy-to-use experience."
                  theme="dark"
                  align="left"
                  className="!mb-0"
                />
              </div>

              {/* RIGHT SIDE - 2x2 Grid */}
              <div className="w-full lg:w-[60%] relative">
                {/* Subtle Background Grid System for connection */}
                <div className="hidden sm:grid absolute inset-[-24px] grid-cols-2 grid-rows-2 opacity-30 pointer-events-none -z-10">
                  <div className="border-r border-b border-white/[0.05]" />
                  <div className="border-b border-white/[0.05]" />
                  <div className="border-r border-white/[0.05]" />
                  <div className="" />
                </div>

                <div className="grid sm:grid-cols-2 gap-6 relative z-10">
                  {[
                    { title: "Simple", icon: Layout, desc: "Tools designed to be straightforward, even for users who are not technical.", color: "text-blue-400", nodeColor: "bg-blue-500", borderHover: "group-hover:border-blue-500/40", gradient: "from-blue-500/10" },
                    { title: "Fast", icon: Zap, desc: "Get everyday file-processing tasks done without unnecessary complexity.", color: "text-violet-400", nodeColor: "bg-violet-500", borderHover: "group-hover:border-violet-500/40", gradient: "from-violet-500/10" },
                    { title: "Accessible", icon: Globe, desc: "Use tools directly from your browser without installing heavy software.", color: "text-cyan-400", nodeColor: "bg-cyan-500", borderHover: "group-hover:border-cyan-500/40", gradient: "from-cyan-500/10" },
                    { title: "Practical", icon: Wrench, desc: "Focused on tools people actually need for everyday file work.", color: "text-fuchsia-400", nodeColor: "bg-fuchsia-500", borderHover: "group-hover:border-fuchsia-500/40", gradient: "from-fuchsia-500/10" }
                  ].map((card, i) => (
                    <motion.div key={i} variants={itemVariants} className="group relative z-10 flex h-full">

                      <div className={`w-full bg-[#0a0f1a]/50 backdrop-blur-xl rounded-[24px] p-8 border border-white/[0.05] transition-all duration-300 hover:-translate-y-2 ${card.borderHover} flex flex-col relative overflow-hidden shadow-2xl`}>

                        {/* Inner Top Highlight */}
                        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Subtle Radial Hover Glow behind icon */}
                        <div className={`absolute top-0 left-0 w-48 h-48 bg-gradient-to-br ${card.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-br-full`} />

                        {/* Icon Container */}
                        <div className="relative mb-8 flex items-center justify-between z-10">
                          <div className="w-14 h-14 rounded-[16px] bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.08] transition-colors duration-300 shadow-lg">
                            <card.icon className={`w-6 h-6 ${card.color} opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`} />
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 flex-grow flex flex-col">
                          <h3 className="text-[19px] font-bold text-white mb-4 flex flex-col items-start gap-3">
                            {card.title}
                            <div className={`h-[2px] w-6 rounded-full ${card.nodeColor} opacity-70 group-hover:opacity-100 group-hover:w-10 transition-all duration-300 shadow-[0_0_8px_currentColor]`} />
                          </h3>
                          <p className="text-slate-400 text-[14px] leading-[1.7] font-light">
                            {card.desc}
                          </p>
                        </div>

                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 9. HOW IT WORKS */}
      <section className="py-24 bg-slate-50 border-t border-slate-100 overflow-hidden">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center max-w-2xl mx-auto mb-14 relative z-10"
          >
            <SectionHeader
              eyebrow="Process"
              title="How it Works"
              description="Three simple steps to get your files ready."
              className="!mb-0"
            />
          </motion.div>

          <div className="relative max-w-5xl mx-auto px-0 sm:px-6">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[300px] bg-gradient-to-r from-blue-100/30 via-purple-100/30 to-emerald-100/30 rounded-full blur-[100px] pointer-events-none" />

            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[74px] left-[18%] right-[18%] h-[1px] bg-gradient-to-r from-blue-200/60 via-purple-200/60 to-emerald-200/60 transition-opacity duration-300" />

            {/* Connecting Line (Mobile) */}
            <div className="block md:hidden absolute top-[40px] bottom-[40px] left-[50px] w-[1px] bg-gradient-to-b from-blue-200/60 via-purple-200/60 to-emerald-200/60" />

            <div className="grid md:grid-cols-3 gap-4 md:gap-10 relative z-10">
              {[
                {
                  num: "01",
                  title: "Choose a Tool",
                  desc: "Find the specific tool you need from our comprehensive library.",
                  icon: Search,
                  color: "text-blue-600",
                  bg: "bg-blue-50/80",
                  border: "border-blue-100/60",
                  badgeBg: "bg-blue-100 text-blue-700",
                  hoverBorder: "group-hover:border-blue-200"
                },
                {
                  num: "02",
                  title: "Upload Your File",
                  desc: "Add your file directly in your browser. No software required.",
                  icon: Upload,
                  color: "text-purple-600",
                  bg: "bg-purple-50/80",
                  border: "border-purple-100/60",
                  badgeBg: "bg-purple-100 text-purple-700",
                  hoverBorder: "group-hover:border-purple-200"
                },
                {
                  num: "03",
                  title: "Process & Download",
                  desc: "Complete the task instantly and download your result.",
                  icon: Download,
                  color: "text-emerald-600",
                  bg: "bg-emerald-50/80",
                  border: "border-emerald-100/60",
                  badgeBg: "bg-emerald-100 text-emerald-700",
                  hoverBorder: "group-hover:border-emerald-200"
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="group relative flex md:flex-col items-start md:items-center text-left md:text-center p-6 rounded-[32px] transition-all duration-200 hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-transparent hover:border-slate-100 hover:-translate-y-1"
                >
                  {/* Icon Container */}
                  <div className="relative shrink-0 mb-0 md:mb-8 mr-6 md:mr-0">
                    {/* Badge */}
                    <div className={`absolute -top-2 -right-2 md:-right-3 md:-top-3 flex items-center justify-center w-7 h-7 rounded-full ${step.badgeBg} text-[11px] font-bold border-2 border-slate-50 group-hover:border-white shadow-sm z-10 transition-transform duration-200 group-hover:scale-110`}>
                      {step.num}
                    </div>

                    {/* Main Icon */}
                    <div className={`w-[52px] h-[52px] md:w-[76px] md:h-[76px] rounded-[20px] md:rounded-[28px] ${step.bg} border ${step.border} flex items-center justify-center ${step.color} transition-all duration-200 ${step.hoverBorder} group-hover:bg-white shadow-sm`}>
                      <step.icon className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-200 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-1 md:pt-0">
                    <h3 className="text-[17px] md:text-[19px] font-bold text-slate-800 mb-2">{step.title}</h3>
                    <p className="text-slate-500 text-[14.5px] leading-relaxed md:px-2">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. WHY USE FILEINATOR? - 2x2 Feature Layout */}
      <section className="py-24 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-xl">
                <SectionHeader
                  eyebrow="Benefits"
                  title="Why Use Fileinator?"
                  description="We focus on building reliable, privacy-conscious tools that solve real problems."
                  align="left"
                  className="!mb-0"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {[
                { title: "All Your Tools in One Place", icon: Layout, desc: "No need to jump between multiple websites for common file tasks. Everything you need is accessible from a single, unified interface.", color: "text-blue-600", bg: "bg-blue-50/80", border: "border-blue-100/50", hoverBorder: "group-hover:border-blue-200/80" },
                { title: "Simple by Design", icon: MousePointerClick, desc: "Clean interfaces that make complicated file operations easier to understand. No confusing settings or overwhelming options.", color: "text-purple-600", bg: "bg-purple-50/80", border: "border-purple-100/50", hoverBorder: "group-hover:border-purple-200/80" },
                { title: "Browser-Based", icon: Globe, desc: "Access your tools directly from your browser. No heavy software to install, update, or manage on your device.", color: "text-emerald-600", bg: "bg-emerald-50/80", border: "border-emerald-100/50", hoverBorder: "group-hover:border-emerald-200/80" },
                { title: "Built for Everyday Work", icon: CheckCircle2, desc: "Designed around practical file-processing tasks that people use regularly in their academic or professional lives.", color: "text-fuchsia-600", bg: "bg-fuchsia-50/80", border: "border-fuchsia-100/50", hoverBorder: "group-hover:border-fuchsia-200/80" },
              ].map((reason, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative flex flex-col p-8 lg:p-10 rounded-[24px] border border-slate-200/50 bg-[#fafbfc] transition-all duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-[0_12px_40px_rgb(0,0,0,0.04)] overflow-hidden"
                >
                  {/* Subtle inner gradient/glow */}
                  <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="mb-8 relative z-10">
                    <div className={`w-14 h-14 rounded-[18px] ${reason.bg} border ${reason.border} flex items-center justify-center ${reason.color} transition-all duration-300 group-hover:scale-105 ${reason.hoverBorder} group-hover:bg-white shadow-sm`}>
                      <reason.icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-[20px] font-bold text-slate-800 mb-3">{reason.title}</h3>
                    <p className="text-slate-500 text-[15px] leading-[1.7]">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 8. PRIVACY / TRUST - Premium Dark Section */}
      <section className="py-24 bg-[#0a0a0f] text-white relative overflow-hidden">
        {/* Deep background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >

            <SectionHeader
              eyebrow="Privacy"
              title="Your Files Matter"
              description="Fileinator is designed to provide convenient file-processing tools while keeping the user experience simple and privacy-conscious."
              theme="dark"
              className="!mb-10 max-w-2xl mx-auto"
            />
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-blue-200">
              <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">Secure connections</span>
              <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">Privacy focused</span>
              <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">Trusted processing</span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 7. BUILT FOR EVERYDAY WORK - Compact Grid */}
      <section className="py-24 bg-slate-50 border-b border-slate-100">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <SectionHeader
              eyebrow="Audience"
              title="Built for Everyday File Work"
              description="Tools designed for the people who actually need them."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 relative z-10">
              {[
                { title: "Students", icon: GraduationCap, desc: "Assignments & documents", color: "text-blue-600", bg: "bg-blue-50/80", hoverBg: "group-hover:bg-blue-100/60" },
                { title: "Professionals", icon: Briefcase, desc: "Reports & workplace files", color: "text-indigo-600", bg: "bg-indigo-50/80", hoverBg: "group-hover:bg-indigo-100/60" },
                { title: "Creators", icon: Sparkles, desc: "Images & media workflows", color: "text-fuchsia-600", bg: "bg-fuchsia-50/80", hoverBg: "group-hover:bg-fuchsia-100/60" },
                { title: "Everyday Users", icon: User, desc: "Quick conversions & edits", color: "text-teal-600", bg: "bg-teal-50/80", hoverBg: "group-hover:bg-teal-100/60" }
              ].map((audience, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group flex flex-col items-center text-center p-8 bg-white rounded-[20px] border border-slate-200/50 shadow-[0_2px_10px_rgb(0,0,0,0.01)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300/80 hover:shadow-[0_12px_40px_rgb(0,0,0,0.04)]"
                >
                  <div className={`w-14 h-14 rounded-[16px] ${audience.bg} flex items-center justify-center mb-6 ${audience.color} transition-all duration-300 ${audience.hoverBg} group-hover:scale-105`}>
                    <audience.icon className="w-6 h-6 transition-transform duration-300" />
                  </div>
                  <h3 className="text-[17px] font-bold text-slate-800 mb-2">{audience.title}</h3>
                  <p className="text-[14px] text-slate-500 leading-relaxed px-2">{audience.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 10. FINAL CTA - Premium Gradient */}
      <section className="py-24 bg-white relative overflow-hidden">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-950 p-12 md:p-20 text-center text-white shadow-2xl border border-blue-800/30"
          >
            {/* Animated BG Blobs inside CTA */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div animate={{ x: [0, 20, 0], y: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -top-[30%] -left-[10%] w-[60%] h-[100%] rounded-full bg-blue-500/30 blur-[100px]" />
              <motion.div animate={{ x: [0, -20, 0], y: [0, 20, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[100%] rounded-full bg-purple-500/30 blur-[100px]" />
              {/* Subtle noise texture */}
              <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <div className="flex items-center gap-4 mb-6 justify-center">
                <div className="h-[1px] w-8 md:w-12 bg-gradient-to-r from-transparent to-blue-400/50" />
                <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 whitespace-nowrap">
                  GET STARTED
                </span>
                <div className="h-[1px] w-8 md:w-12 bg-gradient-to-l from-transparent to-purple-400/50" />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight leading-tight">Your Files. Your Tools. <br />One Place.</h2>
              <p className="text-lg md:text-xl text-blue-100/90 mb-10 leading-relaxed max-w-2xl">
                Explore Fileinator’s growing collection of online file tools and find the right tool for your next task.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <Button size="lg" className="group relative bg-white text-blue-700 hover:bg-slate-50 hover:text-blue-800 rounded-full px-8 w-full sm:w-auto h-[56px] text-[17px] font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300 overflow-hidden" asChild>
                  <Link href="/alltools">
                    <span className="relative z-10 flex items-center">
                      Explore All Tools
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-100/0 via-blue-100/50 to-blue-100/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out z-0" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="group bg-white/5 text-white border-white/20 hover:bg-white/10 hover:border-white/40 hover:text-white rounded-full px-8 w-full sm:w-auto h-[56px] text-[17px] font-bold backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300" asChild>
                  <Link href="/">
                    Go to Homepage
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </main >
  );
}
