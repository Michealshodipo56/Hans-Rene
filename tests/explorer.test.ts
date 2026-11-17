import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import {
  explorerReducer as reduce,
  initialExplorerState,
  selectedProduct,
} from "../src/lib/explorer-state";
import {
  explorerProducts,
  productsFor,
  productPrice,
  productUrl,
} from "../src/data/explorer-catalogue";
import { collections } from "../src/lib/design";

test("returning to a collection restores both the filter and chosen product", () => {
  let s = reduce(initialExplorerState, { type: "filter", filter: "Sorbet" });
  s = reduce(s, { type: "product", id: "agbalumo" });
  s = reduce(s, { type: "collection", collection: "Cakes" });
  s = reduce(s, { type: "filter", filter: "Cupcakes" });
  s = reduce(s, { type: "collection", collection: "Gelato" });
  assert.equal(s.filters.Gelato, "Sorbet");
  assert.equal(selectedProduct(s).id, "agbalumo");
  s = reduce(s, { type: "collection", collection: "Cakes" });
  assert.equal(selectedProduct(s).id, "salted-caramel-cupcake");
  assert.equal(s.filters.Cakes, "Cupcakes");
});
test("previous and next wrap inside the active filter", () => {
  let s = reduce(initialExplorerState, { type: "filter", filter: "Sorbet" });
  assert.equal(selectedProduct(s).id, "zobo");
  s = reduce(s, { type: "step", direction: -1 });
  assert.equal(selectedProduct(s).id, "agbalumo");
  s = reduce(s, { type: "step", direction: 1 });
  assert.equal(selectedProduct(s).id, "zobo");
});
test("single-product filters remain stable under repeated navigation", () => {
  let s = reduce(initialExplorerState, {
    type: "collection",
    collection: "Cakes",
  });
  s = reduce(s, { type: "filter", filter: "Cupcakes" });
  for (let i = 0; i < 20; i++)
    s = reduce(s, { type: "step", direction: i % 2 ? 1 : -1 });
  assert.equal(selectedProduct(s).id, "salted-caramel-cupcake");
});
test("a filter change never leaves a product outside the visible selection", () => {
  let s = reduce(initialExplorerState, { type: "product", id: "hazelnut" });
  s = reduce(s, { type: "filter", filter: "Sorbet" });
  assert.equal(selectedProduct(s).kind, "Sorbet");
  s = reduce(s, { type: "filter", filter: "All" });
  assert.equal(selectedProduct(s).id, "zobo");
});
test("stale product actions cannot change a different collection or bypass a filter", () => {
  let s = reduce(initialExplorerState, {
    type: "collection",
    collection: "Loaves",
  });
  assert.deepEqual(reduce(s, { type: "product", id: "hazelnut" }), s);
  s = reduce(initialExplorerState, { type: "filter", filter: "Sorbet" });
  assert.deepEqual(reduce(s, { type: "product", id: "pistachio" }), s);
  assert.deepEqual(reduce(s, { type: "filter", filter: "Not a category" }), s);
});
test("rapid collection changes resolve to the latest input", () => {
  let s = initialExplorerState;
  for (let i = 0; i < 25; i++)
    s = reduce(s, { type: "collection", collection: collections[i % 5].name });
  assert.equal(s.collection, "Treats");
  assert.equal(selectedProduct(s).id, "chocolate-chip-cookie");
});
test("price ranges and availability preserve the catalogue meaning", () => {
  const cake = explorerProducts.find((p) => p.id === "carrot-cake")!;
  assert.equal(productPrice(cake), "From ₦75,000");
  assert.equal(productPrice(cake, true), "₦75,000–₦145,000");
  const doughnut = explorerProducts.find((p) => p.id === "glazed-doughnuts")!;
  assert.equal(doughnut.available, false);
  assert.equal(productPrice(doughnut), "₦3,200");
  assert.equal(
    productUrl(doughnut),
    "https://hansandrene.com/product/glazed-doughnuts/",
  );
});
test("every collection has real products, valid prices and all responsive image files", () => {
  assert.equal(
    new Set(explorerProducts.map((p) => p.id)).size,
    explorerProducts.length,
  );
  for (const c of collections)
    assert.ok(productsFor(c.name).length > 0, c.name);
  for (const p of explorerProducts) {
    assert.ok(Number.isFinite(p.price) && p.price > 0, p.id);
    assert.ok(p.description.length > 0, p.id);
    assert.ok(!p.description.includes("<"), p.id);
    for (const size of [160, 400, 640, 800])
      for (const ext of ["avif", "webp"])
        assert.ok(
          existsSync(`public/images/${p.image}-${size}.${ext}`),
          `${p.id}: ${size}.${ext}`,
        );
  }
});
