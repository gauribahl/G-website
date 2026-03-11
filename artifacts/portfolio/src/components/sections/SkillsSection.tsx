import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";
import { Badge } from "@/components/ui/badge";
import { Brain, Code, Wrench } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    icon: <Code className="w-5 h-5" />,
    skills: ["Python", "Java", "SQL", "JavaScript", "React"]
  },
  {
    title: "AI / ML & GenAI",
    icon: <Brain className="w-5 h-5" />,
    skills: ["PyTorch", "TensorFlow", "Hugging Face Transformers", "LlamaIndex", "LangChain", "Whisper", "Claude API", "OpenAI API", "RAG Pipelines", "LSTM", "Random Forest", "NLP", "Computer Vision", "Few-Shot Prompting"]
  },
  {
    title: "Tools & Frameworks",
    icon: <Wrench className="w-5 h-5" />,
    skills: ["AWS (Lambda, Amplify, EC2)", "Docker", "Git", "Linux", "FastAPI", "NumPy", "Pandas", "MongoDB", "MySQL", "SwiftUI"]
  }
];

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="pb-8 md:pb-12">
      <SectionHeader 
        title="Technical Skills" 
        subtitle="Technologies and tools I've worked with across research, internships, and personal projects."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {SKILL_GROUPS.map((group, index) => (
          <MagicCard key={index} className="rounded-xl border border-border/60 shadow-sm bg-background hover:border-primary/20 transition-colors">
            <Card className="border-0 shadow-none bg-transparent">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                    {group.icon}
                  </div>
                  <CardTitle className="text-lg">{group.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="bg-background hover:bg-muted/50 text-foreground text-sm py-1 px-3 rounded-full font-medium transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MagicCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
