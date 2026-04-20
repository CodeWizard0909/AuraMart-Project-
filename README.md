# 🛒 AuraMart

A complete, modern, and production-grade E-Commerce single-page application (SPA) built to deliver a seamless shopping experience. Engineered with **React 18** and **Vite**, configured dynamically with **Tailwind CSS v4**, and leveraging Context APIs with local-storage persistence.

## 🚀 Features

- **Responsive Modern UI**: Pixel-perfect grid interfaces styled meticulously with Tailwind CSS v4 including rich aesthetic utilities like dark variants, glass-morphism effects (backdrop blur), and sticky navigational layers.
- **Dynamic Currency Converter**: Fully integrated `CurrencyContext` that fetches raw API prices and elegantly toggles the global layout between **USD ($)** and **INR (₹)** based on real-time simulated exchange rates.
- **Dark Mode Support**: Context-driven dark and light themes tied safely to Tailwind v4's class-based mapping selector (`.dark`).
- **Rich User Feedback**: Fluid component transitioning via `framer-motion`. Includes intelligent cart shaking micro-animations when quantities adjust, heart toggle bouncing logic, and `react-toastify` slide-in notifications.
- **Smart Cart & Wishlist Ecosystem**:
  - Incremental quantification controllers inside the Cart tab.
  - Dynamically updates tax percentages, subtotal constraints, and automatic free-shipping thresholds dynamically rendered in your selected currency.
  - Wishlist heart tracking bound securely within deep component cards and the central Navbar badging system.
- **Advanced Filtering & Searching**:
  - Debounced predictive search handling query parsing at 300ms defer.
  - Deep combination filtering mechanism processing categories directly alongside real-time dynamic pricing bounds (e.g. `Under ₹4,275`).
- **Product Gallery**: Leveraging Swiper for dedicated product detail imagery with pagination, navigation, and native zoom support.
- **Validated Checkout Engine**: Utilizes Hook Form bindings alongside `Yup` schema validations tracking real user data inputs gracefully without form reloading.

## 🛠️ Technology Stack

1. **Core**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
2. **Styling Engine**: [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4) - using pure CSS config `@theme` & `@custom-variant` overrides.
3. **Routing**: `react-router-dom` v6
4. **Data Management**: Core Context APIs (`CartContext`, `CurrencyContext`, `ThemeContext`), custom scalable abstractions (`useCart`, `useWishlist`, `useCurrency`).
5. **Data Source**: Axios bindings hitting the [Fake Store API](https://fakestoreapi.com/).
6. **Form Validation**: `react-hook-form` & `@hookform/resolvers/yup`
7. **Animation Layers**: `framer-motion`, `swiper`

## ⚙️ Installation & Setup

1. **System Requirements**: 
   Ensure **Node.js** (v18 or higher) and `npm` are installed.

2. **Clone & Target Environment**:
   Navigate into the project’s main environment directory.

3. **Install Dependencies**:
   Install all internal tracking and module dependencies:
   ```bash
   npm install
   ```

4. **Spin Up Development Node**:
   To test the deployment locally natively using Vite's hot module reload:
   ```bash
   npm run dev
   ```
   > By default, your localized environment bounds will be accessible over `http://localhost:5173/` or `5174`.

5. **Build for Production**:
   Compiling optimal code minification for deployment:
   ```bash
   npm run build
   ```
   A static `dist/` directory handling code-splitting dependencies effectively will safely bundle your React layout.
