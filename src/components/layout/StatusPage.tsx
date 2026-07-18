import Link from "next/link";
import { Button } from "@/components/ui/button";

type StatusPageProps = {
  code: string;
  title: string;
  description: string;
  action?: { label: string; href: string };
};

export function StatusPage({ code, title, description, action }: StatusPageProps) {
  return (
    <div className="mf-page flex min-h-[60dvh] flex-col items-center justify-center text-center">
      <p
        className="font-display text-saffron"
        style={{ fontSize: "var(--text-display)" }}
      >
        {code}
      </p>
      <h1 className="mt-4 font-display text-bg-charcoal">{title}</h1>
      <p className="mt-3 max-w-md break-anywhere leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action ? (
        <Button asChild className="mt-8" size="lg">
          <Link href={action.href}>{action.label}</Link>
        </Button>
      ) : null}
    </div>
  );
}
