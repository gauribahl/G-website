import { useMemo } from "react";
import DottedMap from "dotted-map";

const PINS = [
  { lat: 37.87, lng: -122.26, label: "Berkeley, CA" },
  { lat: 25.2, lng: 55.27, label: "Dubai, UAE" },
  { lat: 20.59, lng: 78.96, label: "India" },
];

export function WorldDotMap() {
  const svgMap = useMemo(() => {
    const map = new DottedMap({ height: 60, grid: "diagonal" });

    PINS.forEach(({ lat, lng }) => {
      map.addPin({
        lat,
        lng,
        svgOptions: { color: "#6366f1", radius: 0.5 },
      });
    });

    return map.getSVG({
      radius: 0.22,
      color: "#94a3b8",
      shape: "circle",
      backgroundColor: "transparent",
    });
  }, []);

  return (
    <div className="relative w-full select-none">
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        alt="World map showing Berkeley, Dubai, and India"
        className="w-full h-auto opacity-90"
        draggable={false}
      />
      <div className="absolute inset-0 pointer-events-none">
        {PINS.map(({ lat, lng, label }) => {
          const x = ((lng + 180) / 360) * 100;
          const y = ((90 - lat) / 180) * 100;
          return (
            <div
              key={label}
              className="absolute flex flex-col items-center"
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -100%)" }}
            >
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_2px] shadow-primary/50" />
                <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
              </div>
              <span className="mt-0.5 text-[9px] font-semibold text-primary/90 bg-background/80 px-1 rounded whitespace-nowrap leading-tight backdrop-blur-sm">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
