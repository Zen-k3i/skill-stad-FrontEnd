"use client";

import type { ReactNode } from "react";
import { useCallback, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CertificateExportProps = {
  filename?: string;
  className?: string;
  children: ReactNode;
};

export function CertificateExport({
  filename = "skill-stad-certificate.png",
  className,
  children,
}: CertificateExportProps) {
  const ref = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const [loading, setLoading] = useState(false);

  const handleDownload = useCallback(async () => {
    const node = ref.current;
    if (!node || busyRef.current) return;
    busyRef.current = true;
    setLoading(true);
    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.rel = "noopener";
      link.click();
    } catch (e) {
      console.error(e);
    } finally {
      busyRef.current = false;
      setLoading(false);
    }
  }, [filename]);

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-2"
          disabled={loading}
          onClick={() => void handleDownload()}
        >
          {loading ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Download className="size-4" aria-hidden />
          )}
          {loading ? "Preparing…" : "Download"}
        </Button>
      </div>

      <div ref={ref} data-certificate-export>
        {children}
      </div>
    </div>
  );
}
