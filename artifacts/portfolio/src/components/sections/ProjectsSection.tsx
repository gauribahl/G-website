import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    title: "Next-Day Smoking Relapse Prediction",
    description: "Implementing LSTM and Random Forest models on multimodal time-series data (sleep metrics, actigraphy, EMA) to predict next-day smoking relapse vulnerability. Applying LOOCV and SHAP analysis across a 100-participant longitudinal dataset.",
    tags: ["PyTorch", "Scikit-learn", "Pandas", "LSTM", "SHAP"],
    githubUrl: "https://github.com/gauribahl",
    demoUrl: null,
  },
  {
    title: "AI Powered Workflow Automation",
    description: "Built a RAG pipeline using LlamaIndex and PyTorch Transformers generating 50K+ searchable embeddings, boosting retrieval accuracy by 40%. Developed an OCR and NLP pipeline to extract and structure text from 10K+ mortgage documents with 35% improved accuracy.",
    tags: ["LlamaIndex", "PyTorch", "Hugging Face", "Tesseract", "PyMuPDF"],
    githubUrl: "https://github.com/gauribahl",
    demoUrl: null,
  },
  {
    title: "Real Estate Price Prediction",
    description: "Won 'Best Tech' at the 2025 Property Finder Hackathon. Built a state-of-the-art real estate price prediction model using Random Forest and gradient boosting, estimating prices for hundreds of thousands of properties with 5% average error.",
    tags: ["Python", "Random Forest", "Gradient Boosting", "Scikit-learn", "Pandas"],
    githubUrl: "https://github.com/gauribahl",
    demoUrl: null,
  }
];

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
        <SectionHeader 
          title="Featured Projects" 
          subtitle="Machine learning and AI systems I've built, researched, and shipped."
        />
        <Button variant="ghost" className="hidden md:flex mb-2 text-primary hover:text-primary/80" asChild>
          <a href="https://github.com/gauribahl" target="_blank" rel="noreferrer">
            View all on GitHub <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
      
      <div className="mt-8 flex justify-center md:hidden">
        <Button variant="outline" asChild>
          <a href="https://github.com/gauribahl" target="_blank" rel="noreferrer">
            View all on GitHub <Github className="ml-2 w-4 h-4" />
          </a>
        </Button>
      </div>
    </SectionWrapper>
  );
}

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  return (
    <MagicCard className="group h-full flex flex-col rounded-xl border border-border/60 hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background overflow-hidden">
      <Card className="h-full flex flex-col border-0 shadow-none bg-transparent">
        <CardHeader className="pb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 pb-6">
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-secondary/50 text-secondary-foreground font-medium rounded-md px-2.5 py-0.5 text-xs border border-border/50">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter className="pt-0 flex items-center gap-3 border-t border-border/30 px-6 py-4 bg-muted/20">
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-medium"
          >
            <Github className="w-4 h-4" /> Code
          </a>
          {project.demoUrl && (
            <>
              <span className="text-border mx-1">•</span>
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            </>
          )}
        </CardFooter>
      </Card>
    </MagicCard>
  );
}
