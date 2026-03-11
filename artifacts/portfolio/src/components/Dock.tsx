import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const DOCK_ITEMS = [
  {
    label: "Home",
    icon: Home,
    href: "#home",
  },
  {
    label: "GitHub",
    icon: Github,
    href: "https://github.com/gauribahl",
    external: true,
  },
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/gauri-bahl/",
    external: true,
  },
  {
    label: "Email",
    icon: Mail,
    href: "mailto:gbahl@berkeley.edu",
  },
];

function DockIcon({
  href,
  label,
  icon: Icon,
  external,
  mouseX,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  external?: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleSpring = useSpring(
    useTransform(distance, [-120, 0, 120], [1, 1.65, 1]),
    { mass: 0.1, stiffness: 180, damping: 14 }
  );

  const ySpring = useSpring(
    useTransform(distance, [-120, 0, 120], [0, -10, 0]),
    { mass: 0.1, stiffness: 180, damping: 14 }
  );

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-popover border border-border text-popover-foreground text-xs font-medium shadow-md whitespace-nowrap pointer-events-none">
          {label}
        </div>
      )}
      <motion.a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        aria-label={label}
        style={{ scale: scaleSpring, y: ySpring }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          "flex items-center justify-center w-11 h-11 rounded-xl",
          "bg-background border border-border/60 shadow-sm",
          "text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-muted/60",
          "transition-colors cursor-pointer"
        )}
      >
        <Icon className="w-5 h-5" />
      </motion.a>
    </div>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "flex items-end gap-3 px-4 py-3 rounded-2xl",
          "bg-background/80 backdrop-blur-xl border border-border/60 shadow-xl shadow-black/10"
        )}
      >
        {DOCK_ITEMS.map((item) => (
          <DockIcon key={item.label} mouseX={mouseX} {...item} />
        ))}
      </motion.div>
    </div>
  );
}
