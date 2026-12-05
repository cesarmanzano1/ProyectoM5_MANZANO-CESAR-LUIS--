// src/App.tsx
// src/App.tsx
import { useState, type JSX } from "react";
import { CartDrawer } from "./componets/CartDrawer";
import { AppRoutes } from "./router/AppRoutes";
import { FondoOndas } from "./ui/FondoOndas";

function App(): JSX.Element {
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  return (
    <>
      <FondoOndas />
      <div className="relative z-10 min-h-screen">
        <AppRoutes onOpenCart={() => setIsCartOpen(true)} />
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default App;
// import { useState, type JSX } from "react";
// import { CartDrawer } from "./componets/CartDrawer";
// import { AppRoutes } from "./router/AppRoutes";
// import { FondoOndas } from "./ui/FondoOndas";

// function App(): JSX.Element {
//   const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

//   return (
//     <>
//       <FondoOndas />
//       <div className="relative z-10 min-h-screen">
//         <AppRoutes onOpenCart={() => setIsCartOpen(true)} />
//       </div>
//       <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//     </>
//   );
// }

// export default App;