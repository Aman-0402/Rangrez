// The "made by hand" photo bento on Home. The photos are public-domain stand-ins (PHOTOS.md), not this shop's cloth.
import { photo } from "./fx";
import { href } from "./nav";

const TILES = [
  { img: "s3", label: "Woven by hand", alt: "Hands guiding threads on a handloom, with a striped border taking shape", cls: "wide" },
  { img: "s1", label: "Rolls of cloth", alt: "A stack of folded plain fabrics with one bright checked cloth on top", cls: "tall" },
  { img: "s2", label: "Bandhani, tied and dyed", alt: "A purple cloth covered in small white tied-dye dots", cls: "" },
  { img: "s6", label: "On the loom", alt: "A wooden handloom with threads stretched across it", cls: "wide" },
  { img: "s4", label: "Woven borders", alt: "A red and cream woven cloth with rows of birds and lamps", cls: "" },
];

/** Five pictures of cloth and craft, each opening the collection. */
export function Craft() {
  return (
    <section className="wrap py-14 md:py-20">
      <h2 className="title" data-reveal>Cloth with a story</h2>
      <p className="mt-3 max-w-xl text-lg text-muted" data-reveal>Every piece starts as thread, a loom or a dye pot. Here is where it comes from.</p>
      <ul className="kinds">
        {TILES.map((t) => (
          <li key={t.img} className={t.cls} data-reveal>
            <a href={href("shop/")} aria-label={`${t.label}. See the collection`}>
              <img src={photo(t.img)} alt={t.alt} loading="lazy" decoding="async" />
              <span>{t.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">Stand-in photos from the public domain, not this shop's own cloth. A real boutique shows its own pieces here.</p>
    </section>
  );
}
