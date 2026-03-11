import { SectionWrapper } from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Send } from "lucide-react";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="py-24 md:py-40">
      <div className="max-w-2xl mx-auto text-center bg-muted/40 rounded-3xl p-8 md:p-16 border border-border/50 shadow-sm relative overflow-hidden">
        
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
            <Send className="w-8 h-8 ml-1" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
            Let's build something together
          </h2>
          
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
          </p>
          
          <Button size="lg" className="rounded-full px-8 text-base h-14 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 w-full sm:w-auto" asChild>
            <a href="mailto:alex.johnson@email.com">
              Say Hello
            </a>
          </Button>
          
          <div className="flex items-center justify-center gap-6 mt-12 pt-8 border-t border-border/50">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors font-medium text-sm">
              <Github className="w-5 h-5" /> GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors font-medium text-sm">
              <Linkedin className="w-5 h-5" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
