import { SectionWrapper, SectionHeader } from "@/components/SectionWrapper";
import { BriefcaseBusiness, Calendar } from "lucide-react";

const EXPERIENCES = [
  {
    title: "Software Engineering Intern",
    company: "TechCorp",
    date: "Summer 2024",
    description: [
      "Architected and implemented robust REST APIs using Node.js and Express, serving over 10k daily requests.",
      "Optimized database query performance in PostgreSQL, resulting in a 30% reduction in average response time.",
      "Collaborated closely with product managers and designers in a 2-week Agile sprint cycle to deliver new features."
    ]
  },
  {
    title: "Frontend Developer Intern",
    company: "StartupXYZ",
    date: "Summer 2023",
    description: [
      "Spearheaded the redesign of the core customer dashboard using React and Tailwind CSS, improving overall accessibility.",
      "Increased user conversion rate by 15% through A/B testing of critical user flow interfaces.",
      "Mentored two incoming junior developers and established comprehensive documentation for the frontend component library."
    ]
  }
];

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-muted/30 border-y border-border/50">
      <SectionHeader 
        title="Experience" 
        subtitle="Professional roles where I've applied my skills to solve real-world problems."
      />

      <div className="max-w-3xl space-y-8 md:space-y-12 pl-4 md:pl-0 border-l-2 md:border-l-0 border-border/50 ml-4 md:ml-0">
        {EXPERIENCES.map((exp, index) => (
          <div key={index} className="relative md:grid md:grid-cols-4 md:gap-8 md:items-baseline">
            {/* Timeline dot for mobile */}
            <div className="absolute w-3 h-3 bg-primary rounded-full -left-[23px] top-2 md:hidden ring-4 ring-background" />
            
            <div className="md:col-span-1 mb-2 md:mb-0 text-sm font-semibold text-muted-foreground flex items-center md:justify-end gap-2 md:pt-1 uppercase tracking-wider">
              <span className="hidden md:inline"><Calendar className="w-4 h-4 opacity-70" /></span>
              {exp.date}
            </div>
            
            <div className="md:col-span-3 bg-background rounded-2xl p-6 md:p-8 shadow-sm border border-border/60 relative">
               {/* Timeline arrow for desktop */}
              <div className="hidden md:block absolute w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-border/60 -left-[10px] top-8" />
              <div className="hidden md:block absolute w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px] border-r-background -left-[8px] top-8 z-10" />

              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg text-primary hidden sm:block">
                  <BriefcaseBusiness className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium text-sm">{exp.company}</p>
                </div>
              </div>
              
              <ul className="mt-4 space-y-3">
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
