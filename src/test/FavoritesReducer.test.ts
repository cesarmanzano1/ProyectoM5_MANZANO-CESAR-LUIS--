// src/test/FavoritesReducer.test.ts
import { describe, expect, test } from "vitest";
import {
  favoritesReducer,
  initialFavoritesState,
} from "../contexts/favorites/FavoritesReducer";
import { outOfStockProductFixture, productFixture } from "./fixtures";

describe("favoritesReducer", () => {
  test("TOGGLE_FAVORITE agrega y luego quita un producto", () => {
    const added = favoritesReducer(initialFavoritesState, {
      type: "TOGGLE_FAVORITE",
      payload: productFixture,
    });
    expect(added.items).toHaveLength(1);
    expect(added.items[0].id).toBe(productFixture.id);

    const removed = favoritesReducer(added, {
      type: "TOGGLE_FAVORITE",
      payload: productFixture,
    });
    expect(removed.items).toHaveLength(0);
  });

  test("REMOVE_FAVORITE y CLEAR_FAVORITES limpian la lista", () => {
    const state = { items: [productFixture, outOfStockProductFixture] };
    const afterRemove = favoritesReducer(state, {
      type: "REMOVE_FAVORITE",
      payload: productFixture.id,
    });
    expect(afterRemove.items).toEqual([outOfStockProductFixture]);

    const afterClear = favoritesReducer(state, { type: "CLEAR_FAVORITES" });
    expect(afterClear.items).toEqual([]);
  });
});