import {
  explorerProducts,
  productsFor,
  type CollectionName,
} from "@/data/explorer-catalogue";

export type ExplorerState = {
  collection: CollectionName;
  selected: Record<CollectionName, string>;
  filters: Record<CollectionName, string>;
};
export type ExplorerAction =
  | { type: "collection"; collection: CollectionName }
  | { type: "filter"; filter: string }
  | { type: "product"; id: string }
  | { type: "step"; direction: 1 | -1 };
export const initialExplorerState: ExplorerState = {
  collection: "Gelato",
  selected: {
    Gelato: "pistachio",
    Cakes: "carrot-cake",
    Pastries: "brownie",
    Loaves: "banana-loaf",
    Treats: "chocolate-chip-cookie",
  },
  filters: {
    Gelato: "All",
    Cakes: "All",
    Pastries: "All",
    Loaves: "All",
    Treats: "All",
  },
};

/** Synchronous state keeps rapid input deterministic; no animation callback can overwrite a selection. */
export function explorerReducer(
  state: ExplorerState,
  action: ExplorerAction,
): ExplorerState {
  if (action.type === "collection")
    return { ...state, collection: action.collection };
  const collection = state.collection;
  if (action.type === "filter") {
    const matches = productsFor(collection, action.filter);
    if (!matches.length) return state;
    const selected = matches.some((p) => p.id === state.selected[collection])
      ? state.selected[collection]
      : matches[0].id;
    return {
      ...state,
      filters: { ...state.filters, [collection]: action.filter },
      selected: { ...state.selected, [collection]: selected },
    };
  }
  const matches = productsFor(collection, state.filters[collection]);
  const id =
    action.type === "step"
      ? matches[
          (matches.findIndex((p) => p.id === state.selected[collection]) +
            action.direction +
            matches.length) %
            matches.length
        ]?.id
      : action.id;
  if (!id || !matches.some((p) => p.id === id)) return state;
  return { ...state, selected: { ...state.selected, [collection]: id } };
}
export function selectedProduct(state: ExplorerState) {
  return explorerProducts.find(
    (p) => p.id === state.selected[state.collection],
  )!;
}
