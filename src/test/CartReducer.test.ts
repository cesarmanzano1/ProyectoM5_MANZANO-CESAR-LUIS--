// src/test/CartReducer.test.ts
import { describe, expect, test } from "vitest";
import { cartReducer, initialCartState } from "../contexts/carrito/CartReducer";
import {
  cartItemFixture,
  outOfStockProductFixture,
  productFixture,
} from "./fixtures";

describe("cartReducer", () => {
  test("ADD_ITEM_TO_CART agrega un producto con quantity 1", () => {
    const next = cartReducer(initialCartState, {
      type: "ADD_ITEM_TO_CART",
      payload: productFixture,
    });

    expect(next.items).toHaveLength(1);
    expect(next.items[0]).toEqual({ product: productFixture, quantity: 1 });
  });

  test("ADD_ITEM_TO_CART incrementa quantity sin superar el stock disponible", () => {
    const lowStockProduct = { ...productFixture, stock: 2 };
    const stateOnce = cartReducer(initialCartState, {
      type: "ADD_ITEM_TO_CART",
      payload: lowStockProduct,
    });
    const stateTwice = cartReducer(stateOnce, {
      type: "ADD_ITEM_TO_CART",
      payload: lowStockProduct,
    });
    const stateOverStock = cartReducer(stateTwice, {
      type: "ADD_ITEM_TO_CART",
      payload: lowStockProduct,
    });

    expect(stateTwice.items[0].quantity).toBe(2);
    expect(stateOverStock.items[0].quantity).toBe(2);
  });

  test("ADD_ITEM_TO_CART ignora productos sin stock", () => {
    const next = cartReducer(initialCartState, {
      type: "ADD_ITEM_TO_CART",
      payload: outOfStockProductFixture,
    });

    expect(next.items).toHaveLength(0);
  });

  test("DECREMENT_QUANTITY disminuye quantity cuando es mayor a 1", () => {
    const stateWithItem = { items: [{ ...cartItemFixture, quantity: 3 }] };
    const next = cartReducer(stateWithItem, {
      type: "DECREMENT_QUANTITY",
      payload: productFixture.id,
    });

    expect(next.items).toHaveLength(1);
    expect(next.items[0].quantity).toBe(2);
  });

  test("DECREMENT_QUANTITY elimina el producto cuando quantity llega a 0", () => {
    const stateWithItem = { items: [{ ...cartItemFixture, quantity: 1 }] };
    const next = cartReducer(stateWithItem, {
      type: "DECREMENT_QUANTITY",
      payload: productFixture.id,
    });

    expect(next.items).toHaveLength(0);
  });

  test("DECREMENT_QUANTITY de id inexistente no modifica el estado", () => {
    const stateWithItem = { items: [cartItemFixture] };
    const next = cartReducer(stateWithItem, {
      type: "DECREMENT_QUANTITY",
      payload: "id-que-no-existe",
    });

    expect(next.items).toEqual(stateWithItem.items);
  });

  test("REMOVE_ITEM_FROM_CART y CLEAR_CART funcionan correctamente", () => {
    const stateWithItem = { items: [cartItemFixture] };
    const afterRemove = cartReducer(stateWithItem, {
      type: "REMOVE_ITEM_FROM_CART",
      payload: productFixture.id,
    });
    expect(afterRemove.items).toHaveLength(0);

    const afterClear = cartReducer(stateWithItem, { type: "CLEAR_CART" });
    expect(afterClear.items).toEqual([]);
  });
});