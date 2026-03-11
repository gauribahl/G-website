import { useState } from "react";
import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { ChevronDown, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";

const EXPERIENCES = [
  {
    title: "Machine Learning Engineer Intern",
    company: "Property Finder",
    date: "May 2025 – Aug 2025",
    logo: "/property-finder-logo.png",
    logoClass: "object-cover",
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
    logoClass: "",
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
    logoClass: "object-contain p-0.5",
    description: [
      "Developed a Raspberry Pi & Arduino-based visual indicator light system that reduced manual inspection time by 80% by providing real-time tracking of glassware interactions across departments.",
      "Designed and implemented a comprehensive software and UI solution on Raspberry Pi to manage complex I/O systems, integrating hardware components for reliable, large-scale operational control."
    ]
  }
];

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <SectionWrapper id="experience" className="bg-muted/30 border-y border-border/50">
      <SectionHeader 
        title="Experience" 
        subtitle="Click any role to see what I worked on."
      />

      <div className="max-w-3xl space-y-3">
        {EXPERIENCES.map((exp, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={cn(
                "rounded-2xl border transition-all duration-300 bg-background overflow-hidden",
                isOpen ? "border-primary/40 shadow-md" : "border-border/60 shadow-sm hover:border-primary/20 hover:shadow-md"
              )}
            >
              {/* Clickable header row */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center gap-4 p-5 md:p-6 text-left group"
              >
                {/* Logo */}
                {exp.logo ? (
                  <div className="w-11 h-11 rounded-xl overflow-hidden border border-border/40 bg-white flex-shrink-0 flex items-center justify-center">
                    <img src={exp.logo} alt={exp.company} className={cn("w-full h-full", exp.logoClass)} />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Cloud className="w-5 h-5 text-primary" />
                  </div>
                )}

                {/* Title + company */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-foreground text-base truncate">{exp.title}</p>
                  <p className="text-sm text-primary font-medium">{exp.company}</p>
                </div>

                {/* Date + chevron */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="hidden sm:block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {exp.date}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </div>
              </button>

              {/* Expandable bullet points */}
              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <div className="px-5 md:px-6 pb-5 md:pb-6 pt-1">
                    {/* Mobile date */}
                    <p className="sm:hidden text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      {exp.date}
                    </p>
                    <div className="border-t border-border/40 pt-4">
                      <ul className="space-y-3">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="mr-3 text-primary/60 mt-1.5 text-xs flex-shrink-0">◆</span>
                            <span className="text-muted-foreground leading-relaxed text-sm md:text-base">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
