import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Layout, Wrench } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    icon: <Code className="w-5 h-5" />,
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "HTML/CSS"]
  },
  {
    title: "Frameworks & Libraries",
    icon: <Layout className="w-5 h-5" />,
    skills: ["React", "Node.js", "Express", "Next.js", "Tailwind CSS", "TensorFlow"]
  },
  {
    title: "Tools & Technologies",
    icon: <Wrench className="w-5 h-5" />,
    skills: ["Docker", "Git", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL", "AWS", "CI/CD", "Agile/Scrum"]
  }
];

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeader 
        title="Technical Skills" 
        subtitle="Technologies and tools I've worked with throughout my academic and professional journey."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {SKILL_GROUPS.map((group, index) => (
          <Card key={index} className="border-border/60 shadow-sm bg-background hover:border-primary/20 transition-colors">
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
        ))}
      </div>
    </SectionWrapper>
  );
}
