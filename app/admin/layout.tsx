import React from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, Activity, BarChart, LogOut, ShieldAlert } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  // If not logged in, they can go to /admin/login
  // The layout will just pass through for /admin/login
  // But wait, Next.js Layout wraps all children. I need to know if the route is /admin/login.
  // Next.js app router doesn't give pathname in server components easily.
  // Instead, I will let individual pages handle the strict redirects, and the layout will just render the shell IF logged in, else just the children (so /login can render full screen).

  const isAdmin = session?.user?.email === process.env.ADMIN_EMAIL;

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed inset-y-0 z-50 shadow-xl">
        <div className="h-16 flex items-center px-6 font-black text-white tracking-wider border-b border-slate-800">
          <ShieldAlert className="w-5 h-5 mr-2 text-blue-500" />
          FILEINATOR ADMIN
        </div>
        <nav className="flex-1 py-6 flex flex-col gap-2 px-4">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
            <BarChart className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
            <Users className="w-5 h-5" />
            Users
          </Link>
          <Link href="/admin/usage" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
            <Activity className="w-5 h-5" />
            Global Usage
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <form action="/api/auth/signout" method="post">
            <button type="submit" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-slate-800 hover:text-red-400 text-slate-400 transition-colors">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
