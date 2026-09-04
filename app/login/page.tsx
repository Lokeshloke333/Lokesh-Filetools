"use client";

import React, { useState } from "react";
import { ToolLayout } from "@/components/tool/ToolLayout";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";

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
      <div className="flex justify-center w-full my-12">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-900/5 text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 relative border border-blue-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-10 h-10 text-blue-600"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-black text-slate-800 mb-3">
            Welcome to Fileinator
          </h1>
          <p className="text-slate-500 mb-8 max-w-sm mx-auto">
            Sign in to track your usage history. You can still use all Fileinator tools 
            anonymously without an account.
          </p>

          <Button 
            size="lg" 
            variant="outline"
            className="w-full h-14 rounded-2xl text-base font-bold bg-white hover:bg-slate-50 border-slate-200 text-slate-800 transition-all flex items-center justify-center gap-3"
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
            ) : (
              <FcGoogle className="w-6 h-6" />
            )}
            Continue with Google
          </Button>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-400">
              Your files remain completely secure. Processing still happens locally in your browser when possible.
            </p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
