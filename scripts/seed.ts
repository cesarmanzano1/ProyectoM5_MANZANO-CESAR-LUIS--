import "dotenv/config";
import { initializeApp } from "firebase/app";
import {
  collection,
  doc,
  getFirestore,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

// Categorías del supermercado:
type CategoryId = "gaseosas" | "golosinas" | "mercaderia";

const CATEGORY_LABELS: Record<CategoryId, string> = {
  gaseosas: "Gaseosas",
  golosinas: "Golosinas",
  mercaderia: "Mercadería",
};

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const CATALOG: Record<CategoryId, string[]> = {
  gaseosas: [
    "Coca-Cola Original 2.25L",
    "Coca-Cola Sin Azúcar 2.25L",
    "Sprite Lima Limón 2.25L",
    "Fanta Naranja 2.25L",
    "Pepsi Cola 2.25L",
    "7Up Lima Limón 2.25L",
    "Mirinda Naranja 2.25L",
    "Paso de los Toros Pomelo 1.5L",
    "Paso de los Toros Tónica 1.5L",
    "Schweppes Citrus 1.5L",
    "Coca-Cola Lata 354ml",
    "Sprite Zero Lata 354ml",
    "Pepsi Black Lata 354ml",
    "Fanta Uva 1.5L",
    "Cunnington Cola 2.25L",
  ],
  golosinas: [
    "Chocolate Milka con Leche 100g",
    "Chocolate Cofler Block 170g",
    "Alfajor Jorgito Negro Triple",
    "Alfajor Havanna Chocolate",
    "Alfajor Terrabusi Torta",
    "Caramelos Arcor Frutales Bolsa",
    "Chicles Beldent Menta",
    "Chupetines Pico Dulce",
    "Turrón de Maní Georgalos",
    "Oblea Bon o Bon x4",
    "Chocolate Águila Taza 150g",
    "Gomitas Mogul Moras 100g",
    "Bocadito Cabsha",
    "Paragüitas de Chocolate",
    "Galletitas Oreo Paquete 118g",
  ],
  mercaderia: [
    "Yerba Mate Suave 1kg",
    "Aceite de Girasol Botella 900ml",
    "Arroz Largo Fino Tipo 1 Bolsa 1kg",
    "Fideos Tirabuzón Secos Paquete 500g",
    "Harina de Trigo 000 1kg",
    "Azúcar Común Tipo A 1kg",
    "Puré de Tomate Tetrabrik 520g",
    "Lentejas Secas Bolsa 400g",
    "Sal Fina Paquete 500g",
    "Polenta Prestopronta 500g",
    "Fideos Tallarines 500g",
    "Aceite de Oliva Extra Virgen 500ml",
    "Caldo de Verdura x12 Cubitos",
    "Mayonesa Doypack 475g",
    "Atún al Natural en Lata 170g",
  ],
};

function randomPrice(category: CategoryId): number {
  if (category === "golosinas") {
    return Number((650 + Math.random() * 2350).toFixed(2));
  }
  if (category === "gaseosas") {
    return Number((1200 + Math.random() * 2800).toFixed(2));
  }
  return Number((1100 + Math.random() * 4400).toFixed(2));
}

function randomStock(): number {
  return Math.floor(Math.random() * 46) + 5;
}

function createDescription(name: string, category: CategoryId): string {
  const label = CATEGORY_LABELS[category];
  return `${name} pertenece a la categoría "${label}". Producto seleccionado para el abastecimiento diario de Supermercado Pague Menos con buena relación precio-calidad.`;
}

async function seed() {
  const products = Object.entries(CATALOG).flatMap(([categoryId, names]) =>
    names.map((name) => {
      const cat = categoryId as CategoryId;
      return {
        name,
        nameLower: name.toLowerCase(),
        image: `https://picsum.photos/seed/${encodeURIComponent(name)}/300/300`,
        description: createDescription(name, cat),
        price: randomPrice(cat),
        stock: randomStock(),
        categoryId: cat,
      };
    }),
  );

  console.log(`🌱 Sembrando ${products.length} productos de supermercado...\n`);

  for (const product of products) {
    const ref = doc(collection(db, "products"));
    await setDoc(ref, {
      ...product,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    console.log(`✔ [${product.categoryId}] ${product.name}`);
  }

  console.log(`\n✅ ${products.length} productos creados correctamente.`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error al ejecutar el seeder:");
  console.error(error);
  process.exit(1);
});