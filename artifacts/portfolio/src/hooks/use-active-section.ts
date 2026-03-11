import { useState, useEffect } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-20% 0px -80% 0px" } // Adjust to trigger when section is near top
      );

      observer.observe(element);
      return { id, observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs?.element) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, [sectionIds]);

  return activeSection;
}
