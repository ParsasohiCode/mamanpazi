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
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-display text-6xl text-saffron md:text-7xl">{code}</p>
      <h1 className="mt-4 font-display text-2xl text-bg-charcoal md:text-3xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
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
