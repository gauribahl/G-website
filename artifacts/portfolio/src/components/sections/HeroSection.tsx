import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center w-full px-6 pt-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 z-10">
        
        {/* Text content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-border/50 text-sm font-medium text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Open to new opportunities
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground mb-4">
            Hi, I'm <span className="text-primary">Gauri Bahl</span>.
          </h1>
          
          <p className="text-lg md:text-xl font-medium text-foreground/80 mb-5 max-w-xl">
            Cognitive Science (Concentration in AI & ML)
          </p>
          
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed">
            I build intelligent systems at the intersection of machine learning and software engineering. Passionate about LLMs, RAG pipelines, and turning complex data into impactful products.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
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

          <div className="flex items-center gap-5">
            <SocialLink href="https://github.com/gauribahl" icon={<Github className="w-5 h-5" />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/gauri-bahl/" icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" />
            <SocialLink href="mailto:gbahl@berkeley.edu" icon={<Mail className="w-5 h-5" />} label="Email" />
          </div>
        </div>

        {/* Circular photo */}
        <div className="flex-shrink-0">
          <div className="relative w-56 h-56 md:w-72 md:h-72">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl scale-110 opacity-50" />
            <img
              src="/gauri.jpeg"
              alt="Gauri Bahl"
              className="relative w-full h-full rounded-full object-cover object-top border-4 border-background shadow-xl ring-2 ring-primary/20"
            />
          </div>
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
      className="p-2.5 rounded-full bg-muted/50 border border-border/50 text-muted-foreground hover:text-primary hover:bg-primary/5 hover:border-primary/20 transition-all hover:-translate-y-1"
      aria-label={label}
    >
      {icon}
    </a>
  );
}
