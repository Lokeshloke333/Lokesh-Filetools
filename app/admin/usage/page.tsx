import React from "react";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { redirect } from "next/navigation";
import { formatFileSize } from "@/lib/utils/image";

export const metadata = {
  title: "Admin - Usage Logs - Fileinator",
};

export default async function AdminUsagePage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (session?.user?.email !== process.env.ADMIN_EMAIL) {
    redirect("/");
  }

  const adminSupabase = createAdminClient();
  
  // We should join with profiles to get user email, but for simplicity we fetch history and profiles
  const { data: history } = await adminSupabase
    .from("tool_history")
    .select(`
      *,
      profiles(email)
    `)
    .order("used_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-slate-800">Global Usage Logs</h1>
      <p className="text-slate-500">Showing the latest 100 tool executions across the platform.</p>
      
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Time</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">User</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Tool</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">File</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-right">Size Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history?.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-500 whitespace-nowrap">
                    {new Date(item.used_at).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">
                    {/* @ts-ignore - joined data type */}
                    {item.profiles?.email || "Unknown User"}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-md text-xs">{item.tool_name}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600 truncate max-w-[200px]" title={item.file_name}>
                    {item.file_name}
                  </td>
                  <td className="px-6 py-4 text-sm text-right whitespace-nowrap">
                    <div className="flex flex-col items-end">
                      <span className="text-slate-400 line-through text-xs">{formatFileSize(item.file_size)}</span>
                      <span className="font-bold text-green-600">{formatFileSize(item.output_size)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {(!history || history.length === 0) && (
            <div className="p-12 text-center text-slate-500 font-medium">
              No usage data recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
