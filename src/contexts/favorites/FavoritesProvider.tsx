// src/contexts/favorites/FavoritesProvider.tsx
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { Product } from "../../types/Product_types";
import { FavoritesContext } from "./FavoritesContext";
import type { FavoritesState } from "./FavoritesContext.types";
import { favoritesReducer } from "./FavoritesReducer";

const FAVORITES_STORAGE_KEY = "pague_menos_favorites";

const getInitialFavoritesState = (): FavoritesState => {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!saved) return { items: [] };
    const parsed = JSON.parse(saved);
    return { items: Array.isArray(parsed) ? parsed : [] };
  } catch {
    return { items: [] };
  }
};

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(
    favoritesReducer,
    undefined,
    getInitialFavoritesState,
  );

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [state.items]);

  const totalFavorites = state.items.length;

  const isFavorite = useCallback(
    (id: string) => state.items.some((item) => item.id === id),
    [state.items],
  );

  const toggleFavorite = useCallback((product: Product) => {
    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: product,
    });
  }, []);

  const removeFavorite = useCallback((id: string) => {
    dispatch({
      type: "REMOVE_FAVORITE",
      payload: id,
    });
  }, []);

  const clearFavorites = useCallback(() => {
    dispatch({
      type: "CLEAR_FAVORITES",
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites: state.items,
      totalFavorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
    }),
    [
      state.items,
      totalFavorites,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
    ],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};