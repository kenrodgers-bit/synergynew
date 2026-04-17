import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="section-shell flex min-h-screen items-center justify-center py-12">
      <div className="max-w-xl">
        <EmptyState
          title="Page not found"
          description="The page you were looking for does not exist or may have been moved inside Synergy."
          action={
            <Link href="/">
              <Button>Return home</Button>
            </Link>
          }
        />
      </div>
    </div>
  );
}
