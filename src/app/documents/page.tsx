import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

import { FadeUp } from "@/components/motion/fade-up";
import { DocumentDownloadList } from "@/components/shared/document-download-list";
import { Button } from "@/components/ui/button";

export default function DocumentsPage() {
  return (
    <main className="section-shell py-8 sm:py-10">
      <FadeUp className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.22em] text-brand">
            Synergy resources
          </p>
          <h1 className="text-4xl font-semibold text-slate-950">
            Downloadable company documents
          </h1>
          <p className="page-copy max-w-2xl">
            Access Synergy registration forms, collection records, partnership documents, and school proposal material directly inside the app.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" />
              Home
            </Button>
          </Link>
          <Link href="/login">
            <Button>
              <Download className="h-4 w-4" />
              Open workspace
            </Button>
          </Link>
        </div>
      </FadeUp>
      <div className="mt-10">
        <DocumentDownloadList />
      </div>
    </main>
  );
}
