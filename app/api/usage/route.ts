import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    // Verify authentication securely on the server
    if (!user || authError) {
      console.log("[Usage API] Unauthorized: No session user found or invalid token", authError);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    console.log("[Usage API] Received body:", body);
    const { tool_name, file_name, file_size, output_size } = body;

    // Validate inputs
    if (!tool_name || typeof tool_name !== 'string') {
      console.log("[Usage API] Invalid tool_name:", tool_name);
      return NextResponse.json({ error: 'Invalid tool_name' }, { status: 400 });
    }

    const adminSupabase = createAdminClient();

    // Insert record using the admin client because we will remove RLS INSERT access
    // for standard users to prevent client-side spoofing.
    console.log("[Usage API] Inserting tool_history for user:", user.id);
    const { error } = await adminSupabase.from("tool_history").insert({
      user_id: user.id, // Derived securely from session, NOT from client payload
      tool_name: tool_name.substring(0, 100),
      file_name: file_name ? String(file_name).substring(0, 255) : "unknown_file",
      file_size: Number(file_size) || 0,
      output_size: Number(output_size) || 0,
    });

    if (error) {
      console.error("[Usage API] Supabase insert error:", error);
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }

    console.log("[Usage API] Successfully inserted tool_history");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Usage API] Usage logging error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
