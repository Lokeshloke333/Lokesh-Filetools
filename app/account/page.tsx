import React from "react";
import { ToolLayout } from "@/components/tool/ToolLayout";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import { formatFileSize } from "@/lib/utils/image";

export const metadata = {
  title: "My Account - Fileinator",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session?.user) {
    redirect("/login");
  }

  // Fetch profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  // Fetch stats
  const { count: totalToolsUsed } = await supabase
    .from("tool_history")
    .select("*", { count: "exact", head: true })
    .eq("user_id", session.user.id);

  // Fetch recent activity
  const { data: history } = await supabase
    .from("tool_history")
    .select("*")
    .eq("user_id", session.user.id)
    .order("used_at", { ascending: false })
    .limit(20);

  return (
    <ToolLayout>
      <div className="max-w-4xl mx-auto w-full my-8">
        
        {/* Profile Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
          <div className="w-24 h-24 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200 shadow-inner relative">
            {profile?.avatar_url ? (
              <Image src={profile.avatar_url} alt="Avatar" fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-2xl">
                {profile?.name?.charAt(0) || session.user.email?.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-black text-slate-800 mb-1">{profile?.name || "User"}</h1>
            <p className="text-slate-500 mb-4">{profile?.email || session.user.email}</p>
            <div className="text-sm font-medium text-slate-400">
              Member since: {new Date(profile?.created_at || session.user.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </div>
          </div>
          <div className="shrink-0 bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center w-40">
            <div className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-2">Tools Used</div>
            <div className="text-4xl font-black text-blue-700">{totalToolsUsed || 0}</div>
          </div>
        </div>

        {/* History Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <h2 className="text-lg font-bold text-slate-800">Recent Activity</h2>
          </div>
          
          <div className="overflow-x-auto">
            {history && history.length > 0 ? (
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-white">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Tool</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">File</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-right">Original</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-right">Output</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-700">{item.tool_name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600 truncate max-w-[200px]" title={item.file_name}>
                        {item.file_name}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-500 text-right">
                        {formatFileSize(item.file_size)}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-green-600 text-right">
                        {formatFileSize(item.output_size)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-400 text-right">
                        {new Date(item.used_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-12 text-center text-slate-500 font-medium">
                You haven't used any tools yet. Start processing files to build your history!
              </div>
            )}
          </div>
        </div>

      </div>
    </ToolLayout>
  );
}
