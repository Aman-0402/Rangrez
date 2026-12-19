export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** Items of one type ("All" for every type), up to a price (0 is no limit). */
export const filterItems = (items, type, max) =>
  items.filter((i) => (type === "All" || i.type === type) && (!max || i.price <= max));

/** Two bag lines are the same piece when item, size and asked-for colour all match. */
export const sameLine = (a, b) => a.id === b.id && a.size === b.size && (a.colour ?? "") === (b.colour ?? "");

/** Adds one piece; the same item, size and colour again raises the quantity. */
export function addToBag(bag, item, size, colour = "") {
  const line = { id: item.id, name: item.name, price: item.price, size, colour, qty: 1 };
  return bag.some((l) => sameLine(l, line)) ? bag.map((l) => (sameLine(l, line) ? { ...l, qty: l.qty + 1 } : l)) : [...bag, line];
}

/** Changes a line's quantity and drops it at zero. */
export const changeQty = (bag, line, by) =>
  bag
    .map((l) => (sameLine(l, line) ? { ...l, qty: l.qty + by } : l))
    .filter((l) => l.qty > 0);

export const bagTotal = (bag) => bag.reduce((t, l) => t + l.price * l.qty, 0);

export const orderMessage = (place, bag, name) =>
  [
    `Order enquiry for ${place}`,
    `Name: ${name.trim()}`,
    ...bag.map((l) => `- ${l.name}, size ${l.size}${l.colour ? `, colour ${l.colour}` : ""}, qty ${l.qty} (Rs ${l.price * l.qty})`),
    `Total: Rs ${bagTotal(bag)}`,
    "Please confirm availability.",
  ].join("\n");

/** A saved bag, checked line by line against the catalogue so old or edited storage cannot break the page. */
export function readBag(text, items) {
  try {
    return JSON.parse(text ?? "[]").flatMap((l) => {
      const item = items.find((i) => i.id === l.id);
      if (!item || !item.sizes.includes(l.size) || !Number.isInteger(l.qty) || l.qty < 1) return [];
      return [{ id: item.id, name: item.name, price: item.price, size: l.size, colour: String(l.colour ?? "").slice(0, 30), qty: Math.min(l.qty, 99) }];
    });
  } catch {
    return [];
  }
}
