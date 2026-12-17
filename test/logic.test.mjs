import assert from "node:assert/strict";
import { test } from "node:test";
import { addToBag, bagTotal, changeQty, filterItems, orderMessage } from "../src/logic.js";

const items = [
  { id: "a", name: "Kurti", type: "Kurtis", price: 800 },
  { id: "b", name: "Saree", type: "Sarees", price: 1500 },
];

test("filter by type and price", () => {
  assert.equal(filterItems(items, "All", 0).length, 2);
  assert.deepEqual(filterItems(items, "Sarees", 0).map((i) => i.id), ["b"]);
  assert.deepEqual(filterItems(items, "All", 1000).map((i) => i.id), ["a"]);
});

test("bag adds, merges, removes and totals", () => {
  let bag = addToBag(addToBag([], items[0], "M"), items[0], "M");
  bag = addToBag(bag, items[0], "L");
  assert.deepEqual(bag.map((l) => [l.size, l.qty]), [["M", 2], ["L", 1]]);
  assert.equal(bagTotal(bag), 2400);
  assert.deepEqual(changeQty(bag, bag[1], -1).map((l) => l.size), ["M"]);
});

test("order message", () => {
  const bag = addToBag([], items[1], "Free size");
  assert.equal(orderMessage("Rangrez", bag, " Riya "), "Order enquiry for Rangrez\nName: Riya\n- Saree, size Free size, qty 1 (Rs 1500)\nTotal: Rs 1500\nPlease confirm availability.");
});
