import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center w-full px-6 pt-24 overflow-hidden">
      {/* Decorative subtle background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center z-10">
        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-border/50 text-sm font-medium text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Available for new opportunities
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6">
          Hi, I'm <span className="text-primary">Alex Johnson</span>.
        </h1>
        
        <p className="text-xl md:text-2xl font-medium text-foreground/80 mb-6 max-w-2xl">
          Computer Science Graduate & Full-Stack Developer
        </p>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          I build modern, scalable web applications with a focus on clean code and exceptional user experiences. Passionate about solving complex problems through elegant software architecture.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 group" asChild>
            <a href="#contact">
              Get in touch
              <ArrowDown className="ml-2 w-4 h-4 opacity-70 group-hover:translate-y-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold bg-background hover:bg-muted transition-all" asChild>
            <a href="/resume.pdf" target="_blank" download>
              <Download className="mr-2 w-4 h-4 opacity-70" />
              Download Resume
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-6">
          <SocialLink href="https://github.com" icon={<Github className="w-6 h-6" />} label="GitHub" />
          <SocialLink href="https://linkedin.com" icon={<Linkedin className="w-6 h-6" />} label="LinkedIn" />
          <SocialLink href="mailto:alex.johnson@email.com" icon={<Mail className="w-6 h-6" />} label="Email" />
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noreferrer"
      className="p-3 rounded-full bg-muted/50 border border-border/50 text-muted-foreground hover:text-primary hover:bg-primary/5 hover:border-primary/20 transition-all hover:-translate-y-1"
      aria-label={label}
    >
      {icon}
    </a>
  );
}
