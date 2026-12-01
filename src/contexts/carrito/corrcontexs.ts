// src/contexts/corrcontexs.ts

import { createContext } from "react";
import type { CartContextType } from "./carrcontext_types";

export const CartContext = createContext<CartContextType | undefined>(undefined);