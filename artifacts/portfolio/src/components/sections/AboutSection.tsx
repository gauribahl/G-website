import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { Code2, GraduationCap, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-muted/30 border-y border-border/50">
      <SectionHeader 
        title="About Me" 
        subtitle="My journey into software engineering and what drives me to build."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Hello! I'm a passionate software engineer recently graduated from State University with a B.S. in Computer Science. My journey in tech started when I built my first simple website in high school, which sparked a deep curiosity for how digital experiences are created from scratch.
          </p>
          <p>
            During my academic career, I focused heavily on full-stack web development, systems architecture, and machine learning. I believe that the best software is not just functionally robust, but also accessible, performant, and delightful to use.
          </p>
          <p>
            When I'm not writing code or debugging complex systems, you can usually find me contributing to open-source projects, reading about new tech trends, or exploring the outdoors. I'm currently looking for a full-time role where I can contribute to meaningful projects and continue growing as an engineer.
          </p>
        </div>
        
        <div className="md:col-span-5 space-y-4">
          <InfoCard 
            icon={<GraduationCap className="w-5 h-5 text-primary" />}
            title="Education"
            description="B.S. Computer Science, State University (Expected May 2025)"
          />
          <InfoCard 
            icon={<Code2 className="w-5 h-5 text-primary" />}
            title="Focus"
            description="Full-Stack Web, REST APIs, UI/UX Architecture"
          />
          <InfoCard 
            icon={<Lightbulb className="w-5 h-5 text-primary" />}
            title="Interests"
            description="Open Source, Tech Blogging, AI Integrations"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}

function InfoCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-border/60 shadow-sm hover:shadow-md transition-shadow bg-background/50 backdrop-blur-sm">
      <CardContent className="p-5 flex items-start gap-4">
        <div className="p-2 rounded-lg bg-primary/10 mt-0.5">
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-foreground">{title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
