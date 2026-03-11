import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-muted/30 border-y border-border/50">
      <SectionHeader 
        title="About Me" 
        subtitle="My journey into AI/ML and what drives me to build."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            I'm a Cognitive Science student at UC Berkeley with a concentration in Machine Learning & AI, expected to graduate in May 2026. My academic path reflects a deep curiosity about how intelligence works — both human and artificial — and how we can build systems that are not just powerful, but genuinely useful.
          </p>
          <p>
            I've applied that curiosity in real-world settings, from building production-grade voice intelligence pipelines with LLMs at Property Finder, to designing cloud-native image classification systems for cancer research at Memorial Sloan Kettering. I love working on problems where data, language, and engineering intersect.
          </p>
          <p>
            Outside of work, I'm involved in research through ULAB, exploring machine learning models for behavioral health prediction. I'm currently seeking full-time roles in ML engineering, AI/LLM applications, or software engineering where I can keep pushing the boundaries of what intelligent systems can do.
          </p>
        </div>
        
        <div className="md:col-span-5 space-y-4">
          <InfoCard 
            icon={<GraduationCap className="w-5 h-5 text-primary" />}
            title="Education"
            description="B.A. Cognitive Science (ML & AI), UC Berkeley · Expected May 2026 · GPA: 3.3"
          />
          <InfoCard 
            icon={<Lightbulb className="w-5 h-5 text-primary" />}
            title="Focus Areas"
            description="LLMs, RAG Pipelines, Computer Vision, NLP, Cloud Infrastructure"
          />
          <InfoCard 
            icon={<BookOpen className="w-5 h-5 text-primary" />}
            title="Coursework"
            description="Data Structures, Algorithms, Machine Structures, Computer Security, Discrete Math"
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
