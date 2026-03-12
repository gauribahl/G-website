import { SectionWrapper } from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="py-14 md:py-20">
      <div className="max-w-2xl mx-auto text-center bg-muted/40 rounded-3xl p-8 md:p-16 border border-border/50 shadow-sm relative overflow-hidden">
        
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative z-10">
          <p className="text-2xl md:text-3xl font-semibold text-foreground mb-10 leading-relaxed">
            Let's talk: roles, ideas, or anything in between!
          </p>
          
          <Button size="lg" className="rounded-full px-8 text-base h-14 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 w-full sm:w-auto" asChild>
            <a href="mailto:gbahl@berkeley.edu">
              Connect
            </a>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
