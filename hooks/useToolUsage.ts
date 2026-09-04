import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/tools";
import { createClient } from "@/lib/supabase/client";

interface ToolResult {
  filename?: string;
  outputFormat?: string;
  originalSize?: number;
  processedSize?: number;
}

export function useToolUsage(result: ToolResult | null | undefined, overrideToolName?: string) {
  const pathname = usePathname();
  const lastLoggedSignature = useRef<string | null>(null);

  useEffect(() => {
    if (!result) return;

    // Create a unique signature for this specific successful result to prevent
    // duplicate logging caused by React strict mode, component remounts, or effect re-runs.
    const signature = `${result.filename}-${result.originalSize}-${result.processedSize}`;
    
    if (lastLoggedSignature.current === signature) {
      return; // Already logged this exact result
    }

    const logUsage = async () => {
      try {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        
        // Only log if user is authenticated
        if (!session?.user) return;

        // Find tool name from pathname or use override
        let toolName = overrideToolName;
        if (!toolName) {
          const toolId = pathname?.split('/').filter(Boolean).pop();
          const tool = TOOLS.find(t => t.id === toolId || t.href === pathname);
          toolName = tool?.title || toolId || "Unknown Tool";
        }

        // Send usage log securely to server
        // Server will derive the authenticated user ID securely, preventing spoofing.
        const res = await fetch("/api/usage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tool_name: toolName,
            file_name: result.filename,
            file_size: result.originalSize,
            output_size: result.processedSize,
          }),
        });

        if (res.ok) {
          console.log("[useToolUsage] Usage logged successfully");
          lastLoggedSignature.current = signature;
        } else {
          console.error("[useToolUsage] Failed to log usage via API, status:", res.status);
        }
      } catch (error) {
        // Silently swallow completely to guarantee file processing never breaks
        console.error("[useToolUsage] Network or API error logging tool usage:", error);
      }
    };

    logUsage();
  }, [result, pathname, overrideToolName]);
}
