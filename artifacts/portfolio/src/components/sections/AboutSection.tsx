import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { BookOpen, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";

const EXPLORING = [
  "Agentic workflows (n8n, LangChain)",
  "Diffusion models",
  "LLM evaluation & red-teaming",
  "Multimodal systems",
];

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
            I'm a Cognitive Science (ML & AI) student at UC Berkeley, graduating May 2026. I love working on problems where data, language, and engineering intersect and keen to explore how foundation models reason, generalize, sometimes spectacularly failing as well.
          </p>
          <p>
            I've built production agentic voice pipelines at Property Finder and cloud-native cancer detection systems at Memorial Sloan Kettering. I have experience building RAG pipelines, LLM evals, and agentic workflows. Currently, I'm involved in ML research in behavioral health through ULAB @ Berkeley.
          </p>
          <p>
            I care about the gap between what AI claims to do and what it actually does. That's what keeps me building.
          </p>
        </div>
        
        <div className="md:col-span-5 space-y-4">
          <InfoCard 
            icon={<Lightbulb className="w-5 h-5 text-primary" />}
            title="Focus Areas"
            description="LLMs, RAG Pipelines, Computer Vision, NLP, Cloud Infrastructure"
          />

          <MagicCard className="rounded-xl border border-border/60 shadow-sm bg-background/50 backdrop-blur-sm hover:shadow-md transition-shadow">
            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 mt-0.5 flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Currently Exploring</h4>
                  <ul className="space-y-1">
                    {EXPLORING.map((item) => (
                      <li key={item} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-primary/50 mt-0.5">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </MagicCard>
        </div>
      </div>
    </SectionWrapper>
  );
}

function InfoCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <MagicCard className="rounded-xl border border-border/60 shadow-sm bg-background/50 backdrop-blur-sm hover:shadow-md transition-shadow">
      <Card className="border-0 shadow-none bg-transparent">
        <CardContent className="p-5 flex items-start gap-4">
          <div className="p-2 rounded-lg bg-primary/10 mt-0.5 flex-shrink-0">
            {icon}
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{title}</h4>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </CardContent>
      </Card>
    </MagicCard>
  );
}
