import { DYES } from "./looks";

/** The dye pots: pick a colour, or "as made" for the colour the piece comes in. */
export function Dyes({ value, natural, onChange }: { value: string; natural: string; onChange: (dye: string) => void }) {
  return (
    <div className="dyes" role="group" aria-label="Colour">
      {[["", natural], ...DYES.filter(([, colour]) => colour !== natural)].map(([name, colour]) => (
        <button key={name} type="button" className="dye" aria-pressed={value === name} aria-label={name || "As made"} title={name || "As made"}
          style={{ background: colour }} onClick={() => onChange(name)} />
      ))}
    </div>
  );
}
