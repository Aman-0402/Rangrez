export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** Items of one type ("All" for every type), up to a price (0 is no limit). */
export const filterItems = (items, type, max) =>
  items.filter((i) => (type === "All" || i.type === type) && (!max || i.price <= max));

/** Adds one piece; the same item and size again raises the quantity. */
export function addToBag(bag, item, size) {
  const found = bag.some((l) => l.id === item.id && l.size === size);
  return found
    ? bag.map((l) => (l.id === item.id && l.size === size ? { ...l, qty: l.qty + 1 } : l))
    : [...bag, { id: item.id, name: item.name, price: item.price, size, qty: 1 }];
}

/** Changes a line's quantity and drops it at zero. */
export const changeQty = (bag, line, by) =>
  bag
    .map((l) => (l.id === line.id && l.size === line.size ? { ...l, qty: l.qty + by } : l))
    .filter((l) => l.qty > 0);

export const bagTotal = (bag) => bag.reduce((t, l) => t + l.price * l.qty, 0);

export const orderMessage = (place, bag, name) =>
  [
    `Order enquiry for ${place}`,
    `Name: ${name.trim()}`,
    ...bag.map((l) => `- ${l.name}, size ${l.size}, qty ${l.qty} (Rs ${l.price * l.qty})`),
    `Total: Rs ${bagTotal(bag)}`,
    "Please confirm availability.",
  ].join("\n");
