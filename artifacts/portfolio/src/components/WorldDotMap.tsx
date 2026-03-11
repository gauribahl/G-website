import { MapPin } from "lucide-react";

const LOCATIONS = [
  { city: "Berkeley", region: "California, US", flag: "🇺🇸", color: "bg-indigo-500" },
  { city: "Dubai", region: "UAE", flag: "🇦🇪", color: "bg-amber-500" },
  { city: "India", region: "South Asia", flag: "🇮🇳", color: "bg-orange-500" },
];

export function WorldDotMap() {
  return (
    <div className="flex flex-col gap-3 w-full">
      {LOCATIONS.map(({ city, region, flag, color }) => (
        <div
          key={city}
          className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors group"
        >
          <div className="relative flex-shrink-0">
            <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
            <div className={`absolute inset-0 rounded-full ${color} opacity-40 animate-ping`} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-foreground leading-tight">
              {flag} {city}
            </span>
            <span className="text-[10px] text-muted-foreground leading-tight truncate">{region}</span>
          </div>
        </div>
      ))}

      <div className="mt-1 pt-2.5 border-t border-border/40 flex items-center gap-1.5 text-[10px] text-muted-foreground">
        <MapPin className="w-3 h-3 flex-shrink-0" />
        <span>3 locations worldwide</span>
      </div>
    </div>
  );
}
