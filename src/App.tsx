// src/App.tsx

import { useState, type JSX } from "react";
import { CartDrawer } from "./componets/CartDrawer";
import { AppRoutes } from "./router/AppRoutes";

function App(): JSX.Element {
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  return (
    <>
      <AppRoutes onOpenCart={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default App;