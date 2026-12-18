import { useState, type CSSProperties, type FormEvent } from "react";
import { MapPin, MessageCircle, Minus, Phone, Plus, ShoppingBag } from "lucide-react";
import { addToBag, bagTotal, changeQty, filterItems, orderMessage, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { photo, Pic, PhotoStrip, useFx, Words } from "./fx";
import { Band, Faq, Gallery, Steps } from "./sections";
import { href, page } from "./nav";
import { Marquee, Stats, useFlair } from "./flair";
import { OccasionPicker, STATS, WORDS } from "./extras";

type Item = (typeof PLACE.items)[number];
type Line = { id: string; name: string; price: number; size: string; qty: number };

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const types = ["All", ...new Set(PLACE.items.map((i) => i.type))];
const NAV = [["Home", ""], ["Shop", "shop/"], ["About", "about/"], ["Gallery", "gallery/"], ["Contact", "contact/"]] as const;
const current = { home: "", main: "shop/", about: "about/", gallery: "gallery/", contact: "contact/" }[page];
const startType = types.find((t) => t === new URLSearchParams(location.search).get("type")) ?? "All";
const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
const tile = ([a, b]: string[]) => ({ "--a": a, "--b": b }) as CSSProperties;

function Card({ item, onAdd }: { item: Item; onAdd: (size: string) => void }) {
  const [size, setSize] = useState(item.sizes[0]);
  return (
    <article data-reveal data-tilt className="overflow-hidden rounded-lg border border-line bg-white">
      <div className={`fabric fabric-${item.type.toLowerCase()} relative aspect-[3/4]`} style={tile(item.colors)} aria-hidden>
      </div>
      <div className="grid gap-2 p-3 sm:p-4">
        <h3 className="font-display text-lg font-bold leading-tight">{item.name}</h3>
        <p className="font-bold text-maroon">{rupees(item.price)}</p>
        <label className="label">
          <span className="sr-only">Size for {item.name}</span>
          <select className="field" value={size} onChange={(e) => setSize(e.target.value)}>
            {item.sizes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-solid" aria-label={`Add ${item.name} to bag`} onClick={() => onAdd(size)}>Add to bag</button>
      </div>
    </article>
  );
}

export default function App() {
  useFx();
  useFlair();
  const [type, setType] = useState(startType);
  const [max, setMax] = useState(0);
  const [bag, setBag] = useState<Line[]>([]);
  const shown = filterItems(PLACE.items, type, max) as Item[];
  const count = bag.reduce((n, l) => n + l.qty, 0);

  const order = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name"));
    if (bag.length) window.open(whatsappUrl(PLACE.phone, orderMessage(PLACE.name, bag, name)), "_blank", "noopener");
  };


  const bagLink = page === "main" ? "#bag" : href("shop/#bag");
  const Head = ({ title, text, image }: { title: string; text: string; image: string }) => (
    <section className="hero-photo flex min-h-[34svh] items-center bg-maroon py-12 text-white [--shade:linear-gradient(90deg,var(--color-maroon)_20%,color-mix(in_oklab,var(--color-maroon)_65%,transparent)_70%,color-mix(in_oklab,var(--color-maroon)_40%,transparent))]">
      <img src={photo(image)} alt="" fetchPriority="high" />
      <div className="wrap relative">
        <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl"><Words text={title} /></h1>
        <p className="mt-3 max-w-xl text-lg text-white/85">{text}</p>
      </div>
    </section>
  );

  return (
    <>

      <header className="sticky top-0 z-20 border-b border-line bg-page">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href={href("")} className="font-display text-2xl font-bold italic text-maroon">{PLACE.name}</a>
          <nav aria-label="Pages" className="hidden gap-6 font-bold md:flex">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
          </nav>
          {page === "main"
            ? <a className="btn" href="#bag"><ShoppingBag size={18} aria-hidden />Bag ({count})</a>
            : <a className="btn" href={href("shop/")}><ShoppingBag size={18} aria-hidden />Shop</a>}
        </div>
        <nav aria-label="Pages (phone)" className="wrap flex gap-5 overflow-x-auto pb-2 text-sm font-bold whitespace-nowrap md:hidden">
          {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
        </nav>
      </header>

      <main>
        {page === "home" && (
          <>
      <section className="hero-photo flex min-h-[70svh] items-center bg-maroon py-14 text-white [--shade:linear-gradient(90deg,var(--color-maroon)_20%,color-mix(in_oklab,var(--color-maroon)_65%,transparent)_70%,color-mix(in_oklab,var(--color-maroon)_40%,transparent))]">
        <img src={photo("hero")} alt="" fetchPriority="high" onError={(e) => e.currentTarget.remove()} />
        <div className="wrap">
          <p className="font-bold uppercase tracking-[0.25em] text-zari">{PLACE.tagline}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight md:text-7xl"><Words text="Colours for every" /> <em className="text-zari"><Words text="occasion." from={3} /></em></h1>
          <p className="mt-5 max-w-lg text-lg text-white/80">Pick your size, fill the bag and send it on WhatsApp. The shop confirms what is in stock.</p>
          <a className="btn mt-8 border-zari bg-zari text-ink" href={href("shop/")}>See the collection</a>
        </div>
      </section>

      <div className="py-4"><PhotoStrip names={["s1", "s2", "s3", "s4", "s5", "s6"]} /></div>

            <section className="wrap py-14">
              <h2 className="title" data-reveal>Shop by type</h2>
              <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {types.filter((t) => t !== "All").map((t) => {
                  const item = PLACE.items.find((i) => i.type === t)!;
                  return (
                    <li key={t} data-reveal data-tilt className="overflow-hidden rounded-lg border border-line bg-white">
                      <a href={href(`shop/?type=${encodeURIComponent(t)}`)} className="block">
                        <div className={`fabric fabric-${t.toLowerCase()} relative aspect-[3/4]`} style={tile(item.colors)} aria-hidden />
                        <p className="p-4 font-display text-xl font-bold">{t}</p>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>

        <Stats items={STATS} />
        <OccasionPicker />
        <Marquee words={WORDS} />

        <Steps title="How ordering works" steps={[["Fill your bag","Choose items, sizes and quantities."],["Send on WhatsApp","The list and total go to the shop in one message."],["Confirm and collect","The shop confirms stock, then you collect or arrange delivery."]]} />
            <Band image="hero" title="Something for your next function?"><a href={href("shop/")}>See the collection</a></Band>
          </>
        )}

        {page === "main" && (
          <>
            <Head title="The collection" text="Pick your size, fill the bag and send it on WhatsApp." image="s2" />
        <section className="wrap scroll-mt-20 py-12">
          <h2 className="title" data-reveal>Collection</h2>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {types.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} className={`btn ${type === t ? "btn-solid" : ""}`} onClick={() => setType(t)}>{t}</button>
            ))}
            <select className="field w-auto sm:ml-auto" aria-label="Price limit" value={max} onChange={(e) => setMax(Number(e.target.value))}>
              <option value={0}>Any price</option><option value={1000}>Up to Rs 1,000</option><option value={2000}>Up to Rs 2,000</option><option value={3500}>Up to Rs 3,500</option>
            </select>
          </div>
          {shown.length === 0 && <p className="mt-6 text-muted" role="status">Nothing in this price range. Try another filter.</p>}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
            {shown.map((i) => <Card key={i.id} item={i} onAdd={(size) => setBag((b) => addToBag(b, i, size) as Line[])} />)}
          </div>
        </section>

        <section id="bag" className="wrap scroll-mt-20 pb-14">
          <form onSubmit={order} className="mx-auto grid max-w-xl gap-4 rounded-lg border border-line bg-white p-5 sm:p-6">
            <h2 className="font-display text-3xl font-bold">Your bag</h2>
            {bag.length === 0 ? (
              <p className="text-muted">Empty. Add something from the collection.</p>
            ) : (
              <ul className="grid gap-3">
                {bag.map((l) => (
                  <li key={`${l.id}-${l.size}`} className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
                    <span className="min-w-0 flex-1 font-bold">{l.name}<span className="block text-sm font-normal text-muted">{l.size}, {rupees(l.price)} each</span></span>
                    <button type="button" className="btn size-11 p-0" aria-label={`One less ${l.name} ${l.size}`} onClick={() => setBag((b) => changeQty(b, l, -1) as Line[])}><Minus size={16} aria-hidden /></button>
                    <span className="w-6 text-center tabular-nums">{l.qty}</span>
                    <button type="button" className="btn size-11 p-0" aria-label={`One more ${l.name} ${l.size}`} onClick={() => setBag((b) => changeQty(b, l, 1) as Line[])}><Plus size={16} aria-hidden /></button>
                  </li>
                ))}
              </ul>
            )}
            <p className="flex justify-between text-xl font-bold" aria-live="polite"><span>Total</span><span>{rupees(bagTotal(bag))}</span></p>
            <label className="label">Your name<input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" /></label>
            <button type="submit" className="btn btn-solid disabled:cursor-default disabled:opacity-50" disabled={!bag.length}><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
            <p className="text-sm text-muted">No online payment. This website stores nothing.</p>
          </form>
        </section>
          </>
        )}

        {page === "about" && (
          <>
            <Head title="About the shop" text="Fabric you can feel, cuts that fit." image="s3" />
            <section className="wrap grid items-center gap-10 py-14 lg:grid-cols-2">
              <div data-reveal>
                <h2 className="title">Made for your occasions</h2>
                <p className="mt-4 text-lg text-muted">Rangrez is a boutique for kurtis, sarees, lehengas and dupattas in colours that suit the occasion. We pick fabrics ourselves, check every piece before it goes on the shelf and offer stitching help on request. Visit the shop or send your bag on WhatsApp and we will confirm sizes.</p>
              </div>
              <Pic name="s4" alt="" className="zoom aspect-[4/3] rounded-lg" />
            </section>
        <Faq items={[["Do I pay online?","No. Payment is arranged with the shop."],["Is every size in stock?","The shop confirms stock on WhatsApp before you pay."],["Can I see the fabric first?","Yes. Visit the shop or ask for photos on WhatsApp."],["Can I exchange an item?","Ask the shop on WhatsApp before you buy. Unused pieces can usually be exchanged."]]} />
          </>
        )}

        {page === "gallery" && (
          <>
            <Head title="Gallery" text="A look around." image="s6" />
            <Gallery names={["hero","s1","s2","s3","s4","s5","s6"]} />
          </>
        )}

        {page === "contact" && (
          <>
            <Head title="Contact" text="Visit the shop or ask on WhatsApp." image="s5" />
            <section className="wrap grid gap-8 py-14 md:grid-cols-3">
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Hours</h2>
                <p className="mt-2 text-lg">{PLACE.hoursText}</p>
              </div>
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Shop</h2>
                <p className="mt-2 text-lg text-muted">{PLACE.address}</p>
                <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
              </div>
              <div data-reveal>
                <h2 className="text-2xl font-extrabold">Ask us</h2>
                <p className="mt-2 text-lg text-muted">Sizes, stitching, fabric photos or custom orders.</p>
                <a className="btn btn-solid mt-4" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
              </div>
            </section>
            <Band image="hero" title="Something for your next function?"><a href={href("shop/")}>See the collection</a></Band>
          </>
        )}
      </main>

      <footer className="bg-ink pb-24 pt-8 text-sm text-white/80 md:pb-8">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold italic text-white">{PLACE.name}</p>
            <p>{PLACE.tagline}</p>
            <p className="mt-2">{PLACE.hoursText}</p>
          </div>
          <nav aria-label="Footer pages" className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} className="hover:underline">{label}</a>)}
          </nav>
          <p className="md:text-right">Website by <a className="font-bold text-zari underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a></p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-10 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-solid flex-1" href={bagLink}>{page === "main" ? `Bag (${count})` : "Shop"}</a>
      </nav>
    </>
  );
}
