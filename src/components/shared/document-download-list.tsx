import Link from "next/link";
import { Download, FileText } from "lucide-react";

import { FadeUp } from "@/components/motion/fade-up";
import { COMPANY_DOCUMENTS } from "@/constants/documents";

export function DocumentDownloadList() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {COMPANY_DOCUMENTS.map((document, index) => (
        <FadeUp key={document.id} delay={index * 0.05}>
          <div className="surface-panel interactive-surface border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.95))] p-5 hover:shadow-[0_30px_72px_-36px_rgba(15,23,42,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex rounded-2xl bg-[linear-gradient(180deg,rgba(220,252,231,0.98),rgba(248,250,252,0.96))] p-3 text-brand-dark">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-slate-900">
                    {document.title}
                  </p>
                  <p className="page-copy">{document.description}</p>
                </div>
              </div>
              <span className="rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-xs font-medium text-[#64748B]">
                {document.category}
              </span>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs text-slate-400">{document.filename}</p>
              <Link
                href={document.href}
                download
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/[0.92] px-4 py-2 text-sm font-medium text-[#1E293B] hover:border-brand/30 hover:text-brand-dark"
              >
                <Download className="h-4 w-4" />
                Download
              </Link>
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
  );
}
