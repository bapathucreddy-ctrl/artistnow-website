import indiaRaw from "@svg-maps/india";

type SvgMap = { viewBox: string; locations: { id: string; name: string; path: string }[] };
const india = indiaRaw as unknown as SvgMap;

/**
 * Static India outline (server-rendered so the large path data never ships as JS).
 * Map data: "Map of India" from svg-maps by Victor Cazanave, CC BY 4.0
 * (https://github.com/VictorCazanave/svg-maps). Credited in the footer.
 */
export default function IndiaMapSvg() {
  return (
    <svg viewBox={india.viewBox} className="india-map h-full w-full" role="img" aria-label="Map of India">
      {india.locations.map((l) => (
        <path key={l.id} data-id={l.id} d={l.path}>
          <title>{l.name}</title>
        </path>
      ))}
    </svg>
  );
}
