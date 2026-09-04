"use client";

import React, { useState } from "react";
import { ToolLayout } from "@/components/tool/ToolLayout";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to sign in with Google.");
      setIsLoading(false);
    }
  };

  return (
    <ToolLayout>
      <div className="relative flex flex-col items-center w-full pt-6 md:pt-10 lg:pt-12 pb-24 overflow-hidden">
        
        {/* Subtle Radial Glow Background */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-blue-500/10 via-purple-500/5 to-transparent blur-3xl opacity-60 mix-blend-multiply" />
        </div>
        
        {/* Abstract dotted pattern (optional/subtle) */}
        <div className="absolute inset-0 z-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="relative z-10 w-full max-w-[440px] bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)] text-center transition-all duration-300 hover:shadow-[0_16px_60px_rgba(0,0,0,0.06)]">
          
          <div className="flex flex-col items-center mb-8">
            <Link href="/" className="mb-8 inline-block transition-transform hover:scale-105">
              <Image src="/logo.svg" alt="Fileinator" width={160} height={36} className="h-9 w-auto" priority />
            </Link>
            
            <span className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-widest">
              Welcome back
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
              Sign in to your Fileinator account
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-[280px]">
              Track your tool usage and access your personalized history.
            </p>
          </div>

          <Button 
            variant="outline"
            className="w-full h-[52px] rounded-xl text-[15px] font-semibold bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 shadow-sm transition-all duration-200 flex items-center justify-center gap-3 hover:-translate-y-0.5 hover:shadow-md"
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
            ) : (
              <FcGoogle className="w-5 h-5" />
            )}
            Continue with Google
          </Button>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px bg-slate-100 flex-1" />
          </div>

          <div className="mt-6">
            <p className="text-[13px] font-medium text-slate-400 leading-relaxed">
              Your files stay secure. File processing happens locally in your browser whenever possible.
            </p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
