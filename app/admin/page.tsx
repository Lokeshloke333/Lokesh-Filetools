import React from "react";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";
import { Users, Activity, HardDrive } from "lucide-react";

export const metadata = {
  title: "Admin Dashboard - Fileinator",
};

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (session?.user?.email !== process.env.ADMIN_EMAIL) {
    redirect("/");
  }

  // We should use the admin client for analytics, as RLS blocks global reads
  const adminSupabase = createAdminClient();
  
  // Total Users
  const { count: totalUsers } = await adminSupabase
    .from("profiles")
    .select("*", { count: "exact", head: true });

  // Total Uses
  const { count: totalUses } = await adminSupabase
    .from("tool_history")
    .select("*", { count: "exact", head: true });

  // Popular Tools
  const { data: popularTools } = await adminSupabase
    .from("tool_history")
    .select("tool_name")
    // Note: A real 'group by' requires RPC, but for simplicity we will just count on client side if small, or use a view.
    // For this implementation, we will just fetch recent and group, or leave it simple.
    .limit(1000);

  const toolCounts = popularTools?.reduce((acc: Record<string, number>, curr) => {
    acc[curr.tool_name] = (acc[curr.tool_name] || 0) + 1;
    return acc;
  }, {}) || {};

  const topTools = Object.entries(toolCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-slate-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Users</div>
            <div className="text-3xl font-black text-slate-800">{totalUsers || 0}</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Conversions</div>
            <div className="text-3xl font-black text-slate-800">{totalUses || 0}</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center">
            <HardDrive className="w-7 h-7" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Server Status</div>
            <div className="text-xl font-bold text-green-600">All Systems Operational</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mt-8">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">Most Popular Tools</h2>
        </div>
        <div className="p-6">
          {topTools.length > 0 ? (
            <div className="space-y-4">
              {topTools.map(([name, count], index) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <span className="font-bold text-slate-700">{name}</span>
                  </div>
                  <div className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {count} uses
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-slate-500 text-center py-8">Not enough data yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
