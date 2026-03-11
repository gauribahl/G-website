import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { Calendar, Cloud } from "lucide-react";

const EXPERIENCES = [
  {
    title: "Machine Learning Engineer Intern",
    company: "Property Finder",
    date: "May 2025 – Aug 2025",
    logo: "/property-finder-logo.png",
    description: [
      "Built a production-grade voice intelligence pipeline analyzing 1,000+ daily customer-agent calls using Whisper and Claude Sonnet, extracting insights on customer sentiment, agent behavior, and booking intent.",
      "Designed a prompt evaluation suite benchmarking LLM outputs against human-labeled ground truth across 6+ conversational attributes, reducing QA turnaround from days to same-day automated evaluation.",
      "Improved speaker-specific sentiment and next-step detection accuracy by 30% via few-shot prompt engineering, iterative failure analysis, and strategic model tuning.",
      "Won 'Best Tech' at the 2025 Property Finder Hackathon: built a SOTA real-estate price prediction model (Random Forest + gradient boosting) with 5% average error across hundreds of thousands of properties."
    ]
  },
  {
    title: "Cloud Software Engineer",
    company: "Cloud at California",
    date: "Jan 2024 – May 2024",
    logo: null,
    description: [
      "Built an image classification pipeline for Memorial Sloan Cancer Research Center using AWS Amplify and Lambda, categorizing 5,000 high-resolution images into 23 harmful categories with 30% faster processing.",
      "Migrated MSK's backend from a static EC2 instance to serverless AWS Lambda and API Gateway architecture, reducing infrastructure costs while maintaining on-demand scalability under peak traffic."
    ]
  },
  {
    title: "Embedded Systems Software Engineer",
    company: "Beckman Coulter · UC Berkeley SWE",
    date: "Sep 2023 – May 2024",
    logo: "/swe-logo.jpg",
    description: [
      "Developed a Raspberry Pi & Arduino-based visual indicator light system that reduced manual inspection time by 80% by providing real-time tracking of glassware interactions across departments.",
      "Designed and implemented a comprehensive software and UI solution on Raspberry Pi to manage complex I/O systems, integrating hardware components for reliable, large-scale operational control."
    ]
  }
];

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-muted/30 border-y border-border/50">
      <SectionHeader 
        title="Experience" 
        subtitle="Professional roles where I've applied machine learning and software engineering to solve real problems."
      />

      <div className="max-w-3xl space-y-8 md:space-y-12 pl-4 md:pl-0 border-l-2 md:border-l-0 border-border/50 ml-4 md:ml-0">
        {EXPERIENCES.map((exp, index) => (
          <div key={index} className="relative md:grid md:grid-cols-4 md:gap-8 md:items-baseline">
            <div className="absolute w-3 h-3 bg-primary rounded-full -left-[23px] top-2 md:hidden ring-4 ring-background" />
            
            <div className="md:col-span-1 mb-2 md:mb-0 text-sm font-semibold text-muted-foreground flex items-center md:justify-end gap-2 md:pt-1 uppercase tracking-wider">
              <span className="hidden md:inline"><Calendar className="w-4 h-4 opacity-70" /></span>
              {exp.date}
            </div>
            
            <div className="md:col-span-3 bg-background rounded-2xl p-6 md:p-8 shadow-sm border border-border/60 relative">
              <div className="hidden md:block absolute w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-border/60 -left-[10px] top-8" />
              <div className="hidden md:block absolute w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-background -left-[8px] top-8 z-10" />

              <div className="flex items-center gap-3 mb-4">
                {exp.logo ? (
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-border/40 bg-white flex-shrink-0 flex items-center justify-center">
                    <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Cloud className="w-5 h-5 text-primary" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium text-sm">{exp.company}</p>
                </div>
              </div>
              
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 text-primary/60 mt-1.5 text-xs">◆</span>
                    <span className="text-muted-foreground leading-relaxed text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
