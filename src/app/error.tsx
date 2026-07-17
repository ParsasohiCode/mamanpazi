"use client";

import { useEffect } from "react";
import { StatusPage } from "@/components/layout/StatusPage";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  }, [error]);

  return (
    <>
      <StatusPage
        code="!"
        title="Something simmered over"
        description="A brief kitchen mishap — try again, or return home while we reset the stove."
        action={{ label: "Back to home", href: "/" }}
      />
      <div className="-mt-4 flex justify-center pb-24">
        <Button size="lg" variant="outline" onClick={reset}>
          Try again
        </Button>
      </div>
    </>
  );
}
