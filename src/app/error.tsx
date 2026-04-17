"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section-shell flex min-h-screen items-center justify-center py-12">
      <div className="max-w-xl">
        <ErrorState
          title="Something went wrong"
          description="Synergy could not load this view right now. You can retry the page or return to the previous screen."
          action={<Button onClick={reset}>Try again</Button>}
        />
      </div>
    </div>
  );
}
