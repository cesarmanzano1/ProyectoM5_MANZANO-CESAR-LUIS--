// src/contexts/favorites/FavoritesContext.types.ts
import type { Product } from "../../types/Product_types";

export type FavoritesState = {
  items: Product[];
};

export type FavoritesAction =
  | {
      type: "TOGGLE_FAVORITE";
      payload: Product;
    }
  | {
      type: "REMOVE_FAVORITE";
      payload: string;
    }
  | {
      type: "CLEAR_FAVORITES";
    };

export interface FavoritesContextType {
  favorites: Product[];
  totalFavorites: number;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (product: Product) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
}