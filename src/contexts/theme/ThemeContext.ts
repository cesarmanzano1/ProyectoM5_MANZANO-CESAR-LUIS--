//src/contexts/theme/ThemeContext.ts
import { createContext } from "react";
import type { ThemeContextType } from "./ThemeContext.types";

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);