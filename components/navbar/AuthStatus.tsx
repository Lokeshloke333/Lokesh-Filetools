"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function AuthStatus() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    let mounted = true;
    const fetchSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (mounted) {
        setUser(session?.user || null);
        setAvatarUrl(session?.user?.user_metadata?.avatar_url || null);
        setIsLoading(false);
      }
    };

    fetchSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user || null);
        setAvatarUrl(session?.user?.user_metadata?.avatar_url || null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (isLoading) {
    return <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse"></div>;
  }

  if (!user) {
    return (
      <Button asChild variant="outline" className="rounded-full px-5 py-2 text-sm font-bold border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
        <Link href="/login">Sign In</Link>
      </Button>
    );
  }

  return (
    <div className="relative">
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden border-2 border-white shadow-sm hover:ring-2 hover:ring-blue-500/30 transition-all focus:outline-none"
      >
        {avatarUrl ? (
          <Image src={avatarUrl} alt="Avatar" width={40} height={40} className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-bold text-slate-500">
            {user.email?.charAt(0).toUpperCase()}
          </div>
        )}
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
          <div className="p-3 border-b border-slate-50 bg-slate-50/50">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Signed in as</p>
            <p className="text-sm font-bold text-slate-800 truncate">{user.email}</p>
          </div>
          <div className="p-2 flex flex-col gap-1">
            <Link 
              href="/account" 
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-colors"
              onClick={() => setIsDropdownOpen(false)}
            >
              My Account
            </Link>
            <form action="/api/auth/signout" method="post" className="w-full">
              <button 
                type="submit"
                className="w-full text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
