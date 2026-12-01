// src/contexts/favorites/FavoritesReducer.ts
import type { FavoritesAction, FavoritesState } from "./FavoritesContext.types";

export const initialFavoritesState: FavoritesState = {
  items: [],
};

export function favoritesReducer(
  state: FavoritesState,
  action: FavoritesAction,
): FavoritesState {
  switch (action.type) {
    case "TOGGLE_FAVORITE": {
      const exists = state.items.some((item) => item.id === action.payload.id);

      if (exists) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== action.payload.id),
        };
      }

      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }

    case "REMOVE_FAVORITE": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case "CLEAR_FAVORITES": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}