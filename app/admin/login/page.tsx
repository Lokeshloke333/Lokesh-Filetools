import React from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";

export default async function AdminLoginPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const isAdmin = session?.user?.email === process.env.ADMIN_EMAIL;

  if (isAdmin) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl text-center">
        <div className="w-20 h-20 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
          <ShieldAlert className="w-10 h-10 text-blue-500" />
        </div>
        
        <h1 className="text-3xl font-black text-white mb-3">
          Admin Portal
        </h1>
        <p className="text-slate-400 mb-8">
          This area is restricted to authorized personnel only. 
          {session ? " Your current account is not authorized." : " Please sign in to continue."}
        </p>

        {!session ? (
          <Button asChild size="lg" className="w-full h-14 rounded-2xl text-base font-bold bg-blue-600 hover:bg-blue-700 text-white border-0 transition-all">
            <Link href="/login">Sign in with Google</Link>
          </Button>
        ) : (
          <div className="flex flex-col gap-3">
            <form action="/api/auth/signout" method="post" className="w-full">
              <Button type="submit" size="lg" className="w-full h-14 rounded-2xl text-base font-bold bg-slate-700 hover:bg-slate-600 text-white border-0 transition-all">
                Sign out
              </Button>
            </form>
            <Button asChild variant="outline" size="lg" className="w-full h-14 rounded-2xl text-base font-bold border-slate-600 text-slate-300 hover:bg-slate-700 transition-all">
              <Link href="/">Back to Website</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
