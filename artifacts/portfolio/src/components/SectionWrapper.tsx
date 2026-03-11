import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export function SectionWrapper({ id, className, children }: SectionWrapperProps) {
  return (
    <section 
      id={id} 
      className={cn("py-14 md:py-24 w-full max-w-5xl mx-auto px-6 md:px-12 scroll-mt-16", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 md:mb-12">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{subtitle}</p>
      )}
      <div className="w-12 h-1.5 bg-primary mt-5 rounded-full opacity-80" />
    </div>
  );
}
