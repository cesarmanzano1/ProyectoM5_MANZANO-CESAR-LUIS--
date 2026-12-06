<p align="center">
  <img src="src/assets/logo.png" alt="Logo Supermercado Pague Menos" width="180" />
</p>
# Supermercado Pague Menos — E-Commerce Full-Stack

Aplicación web de comercio electrónico para **Supermercado Pague Menos**, con catálogo de productos filtrable por categorías, carrito persistente, lista de favoritos, autenticación con roles (`customer` y `admin`), checkout transaccional con descuento automático de stock, panel de administración con papelera de reciclaje (*soft delete*) y carga de imágenes en **AWS S3** mediante URLs prefirmadas.

* **Demo en producción:** [Ver aplicación en Vercel](https://proyectom5-manzano-cesar-luis.vercel.app/)

> ![Vista general de Supermercado Pague Menos](src/assets/inicio-gif.gif)

---

## Características Principales

### Tienda y Experiencia de Compra (Cliente)
- **Catálogo Dinámico y Filtros:** Navegación por categorías (*Gaseosas*, *Golosinas*, *Mercadería*), búsqueda por nombre/descripción, filtro *Solo con stock*, ordenamiento por precio y paginación configurable.
- **Carrito Deslizante (`CartDrawer`) y Vista Completa (`CartPage`):** Persistencia automática en `localStorage`, control de cantidades validado contra el stock real y cálculo de subtotales.
- **Lista de Favoritos:** Guardado de productos destacados por el usuario con acceso rápido desde el menú de perfil.
- **Checkout Transaccional con Retiro en Local:** Confirmación de compra mediante transacción atómica en Firestore (`runTransaction`) que valida disponibilidad, descuenta el stock de cada producto y genera la orden en **Mis Compras** (`/my-orders`).
- **Autenticación y Roles:** Registro e inicio de sesión con correo/contraseña, recuperación de contraseña y acceso con **Google OAuth** (Firebase Auth).
- **Tema Claro / Oscuro:** Selector persistente adaptado a la identidad visual azul y amarilla de *Pague Menos*.

> ![Flujo de compra y confirmación de pedido](src/assets/compra-gif.gif)

### Panel de Administración (`/admin`)
- **Rutas Protegidas por Rol:** Acceso exclusivo para usuarios con rol `admin` mediante `ProtectedAdminRoute`.
- **Gestión de Productos (CRUD):** Alta, edición, búsqueda, filtrado y paginación del inventario.
- **Carga de Imágenes en AWS S3:** Subida directa desde el navegador a Amazon S3 utilizando una función serverless en Vercel (`/api/presign`) que genera URLs prefirmadas seguras.
- **Papelera de Reciclaje (Soft Delete):** Envío de productos a papelera (`isDeleted: true`) con posibilidad de restaurarlos o eliminarlos definitivamente.
- **Monitor de Ventas en Tiempo Real:** Visualización instantánea de órdenes confirmadas con alertas de nuevas ventas y ticket detallado por pedido.

> ![Panel de administración y gestión de productos](src/assets/admi-gif.gif)

---

## Tecnologías Utilizadas

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM.
- **Backend & Base de Datos:** Firebase Authentication, Cloud Firestore.
- **Almacenamiento Cloud & Serverless:** AWS SDK v3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`), Vercel Serverless Functions (`api/presign.ts`).
- **Testing & Cobertura:** Vitest, React Testing Library, JSDOM, Mock Service Worker (MSW), `@vitest/coverage-v8`.
- **Despliegue:** Vercel.

---

## Uso de Inteligencia Artificial (IA)

Durante el desarrollo de **Supermercado Pague Menos** se utilizaron herramientas de Inteligencia Artificial como asistencia técnica y creativa a lo largo del proyecto. Las evidencias, prompts y capturas del proceso se encuentran documentadas en la carpeta **`src/docIA/`**.

Los principales aportes fueron:
- **Diseño de identidad visual y recursos gráficos:** Generación y ajuste de banners promocionales, íconos y paletas de colores para los modos claro y oscuro.
- **Integración con servicios Cloud (AWS S3 + Firebase):** Resolución de errores de permisos y firmas en el endpoint `/api/presign` y en transacciones de Firestore.
- **Arquitectura de pruebas automatizadas:** Configuración de Vitest, JSDOM, MSW y redacción de pruebas unitarias y de integración en `src/test/`.


---

## Estructura de Carpetas del Proyecto

```text
ecommerce-ft79/
├── api/                         # Funciones Serverless para Vercel
│   └── presign.ts               # Genera URLs prefirmadas de AWS S3 para subir imágenes
├── scripts/                     # Scripts auxiliares (ej. carga inicial / seed de datos)
├── src/
│   ├── assets/                  # Logotipos, banners del carrusel, íconos y GIFs/capturas
│   ├── componets/               # Componentes principales de interfaz y administración
│   │   ├── admin/               # CRUD de productos, listado de órdenes, sidebar y papelera
│   │   ├── modales/             # Modales específicos (ConfirmOrderModal)
│   │   ├── AdminRoute.tsx       # Protección de vistas administrativas
│   │   ├── CartDrawer.tsx       # Carrito lateral desplegable y flujo de checkout
│   │   ├── header.tsx           # Barra de navegación responsive, menú de usuario y tema
│   │   ├── InicioCarrusel.tsx   # Carrusel automático de promociones en Home
│   │   ├── NuestrosProductosBanner.tsx # Banner de cabecera del catálogo
│   │   └── ProductList.tsx      # Grilla de productos con filtros, búsqueda y paginación
│   ├── config/                  # Configuración e inicialización de Firebase (Auth y Firestore)
│   ├── contexts/                # Estado global con Context API y useReducer
│   │   ├── auth/                # Autenticación, sesión y roles de usuario
│   │   ├── carrito/             # Reducer, provider y persistencia del carrito
│   │   ├── favorites/           # Reducer, provider y persistencia de favoritos
│   │   ├── producto/            # Estado global de productos y operaciones CRUD
│   │   └── theme/               # Gestión del tema claro/oscuro
│   ├── docIA/                   # Capturas y documentación del uso de IA durante el desarrollo
│   ├── feedback/                # Componentes de estado visual (EmptyState, ErrorAlert, LoadingState)
│   ├── layout/                  # Plantillas de estructura (MainLayout y AdminLayout)
│   ├── pages/                   # Vistas principales (HomePage, ProductsPage, CartPage, FavoritesPage, MyOrdersPage, LoginPage, RegisterPage)
│   ├── router/                  # Definición de rutas públicas y protegidas (AppRoutes, ProtectedAdminRoute, ProtectedUserRoute)
│   ├── services/                # Comunicación con Firebase Auth, Firestore y endpoint de subida a S3
│   ├── styles/                  # Estilos globales y tokens de color (global.css, theme.css)
│   ├── test/                    # Suite de pruebas unitarias e integración con Vitest y MSW
│   │   ├── AdminProductForm.test.tsx
│   │   ├── AdminTrashView.test.tsx
│   │   ├── CartReducer.test.ts
│   │   ├── FavoritesReducer.test.ts
│   │   ├── fixtures.ts
│   │   ├── mswServer.test.ts
│   │   ├── mswServer.ts
│   │   ├── ProductList.test.tsx
│   │   ├── ProtectedRoutes.test.tsx
│   │   ├── renderWithProviders.tsx
│   │   ├── setup.ts
│   │   └── smoke.test.tsx
│   ├── types/                   # Interfaces y tipos de TypeScript (Auth, Product, Cart, Order)
│   ├── ui/                      # Componentes UI reutilizables (Button, Modal, Spinner, Title, FondoOndas)
│   ├── App.tsx                  # Componente raíz de la aplicación
│   └── main.tsx                 # Punto de entrada de React
├── .env.example                 # Plantilla de variables de entorno requeridas
└── package.json                 # Dependencias y scripts del proyecto
```

---

## Variables de Entorno

Antes de ejecutar el proyecto en local, creá un archivo `.env` en la raíz del proyecto (podés guiarte con `.env.example`) y completá las siguientes credenciales:

| Variable | Descripción |
|---|---|
| `VITE_FIREBASE_API_KEY` | API Key pública del proyecto en Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación de Firebase |
| `VITE_FIREBASE_PROJECT_ID` | ID del proyecto en Firebase |
| `VITE_FIREBASE_STORAGE_BUCKET` | Bucket de almacenamiento de Firebase |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | ID del remitente de mensajería de Firebase |
| `VITE_FIREBASE_APP_ID` | ID de la aplicación web en Firebase |
| `AWS_REGION` | Región del bucket en AWS S3 (ej. `us-east-1`) |
| `AWS_ACCESS_KEY_ID` | Clave de acceso IAM de AWS con permisos sobre S3 |
| `AWS_SECRET_ACCESS_KEY` | Clave secreta IAM de AWS |
| `S3_BUCKET` | Nombre del bucket S3 donde se almacenan las imágenes de productos |

---

## Instalación y Ejecución en Local (Paso a Paso)

### 1. Requisitos previos
- Tener instalado **Node.js** (versión 18 o superior) y **npm**.
- Contar con un proyecto configurado en **Firebase** (Authentication + Firestore) y un bucket en **AWS S3**.
- *(Opcional, recomendado para probar la subida de imágenes)* Tener instalado **Vercel CLI** (`npm install -g vercel`).

### 2. Clonar el repositorio
```bash
git clone https://github.com/cesarmanzano1/ProyectoM5_MANZANO-CESAR-LUIS--.git
```

### 3. Ingresar a la carpeta del proyecto
```bash
cd PROYECTOM5_MANZANO-CESAR-LUIS/ecommerce-ft79
```

### 4. Instalar las dependencias
```bash
npm install
```

### 5. Configurar las variables de entorno
Copiá el archivo `.env.example` a `.env` y completá tus claves de Firebase y AWS S3:
```bash
cp .env.example .env
```

### 6. Levantar el servidor de desarrollo local
- **Opción A — Solo Frontend (Vite):**
  ```bash
  npm run dev
  ```
  La aplicación quedará disponible en `http://localhost:5173`.

- **Opción B — Frontend + Función Serverless `/api/presign` (Vercel CLI):**
  ```bash
  vercel dev
  ```
  Recomendado si vas a probar la carga de imágenes hacia AWS S3 desde el panel de administración.

---

## Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo local con Vite. |
| `vercel dev` | Ejecuta el frontend junto con las funciones serverless de `api/`. |
| `npm run build` | Compila TypeScript y genera el bundle optimizado de producción. |
| `npm run preview` | Previsualiza localmente el build de producción. |
| `npm run lint` | Ejecuta el linter (`oxlint`) sobre el código fuente. |
| `npm run seed` | Ejecuta el script de carga inicial de datos (`scripts/seed.ts`). |
| `npm test` | Ejecuta todas las pruebas unitarias y de integración con Vitest. |
| `npm run test:watch` | Corre Vitest en modo interactivo (*watch*). |
| `npm run test:coverage` | Ejecuta los tests y genera el reporte de cobertura de código. |

---

## Testing y Calidad de Código

El proyecto cuenta con una suite de pruebas automatizadas en `src/test/` que valida reducers (`CartReducer`, `FavoritesReducer`), componentes de interfaz (`ProductList`), vistas administrativas (`AdminProductForm`, `AdminTrashView`), rutas protegidas (`ProtectedRoutes`) e integración con el servicio de subida de imágenes mediante **MSW** (`mswServer.test.ts`).


## Autor

Proyecto desarrollado por **César Luis Manzano** — **Supermercado Pague Menos** (Módulo 5).