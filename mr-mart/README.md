# Mr.Mart

A custom React + Vite starter for an HCI grocery ordering and home-delivery assignment for Pakistani cities. Built from scratch with React Router and basic CSS. No pre-made template, UI library or backend.

## Run locally

Install Node.js 22 LTS (or a compatible newer LTS) and npm. Extract the ZIP, open a terminal inside the `mr-mart` folder, and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the server with Ctrl+C. To check a production build:

```bash
npm run build
npm run preview
```

For deployment with BrowserRouter, configure your host to serve `index.html` for unknown application routes. Do not open index.html directly from File Explorer.

## Folder structure

```text
mr-mart/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/    # Logo, Navbar, Footer, Icon, PageShell, StatusBadge
    ├── pages/         # One component for each of the 14 requested pages
    ├── data/          # Sample categories
    ├── styles/        # global.css and design tokens
    └── assets/        # Original SVG grocery wallpaper
```

## Routes

| Page | Route |
| --- | --- |
| Home | `/` |
| Sign Up | `/signup` |
| Login | `/login` |
| Categories | `/categories` |
| Search Results | `/search?q=rice` |
| Product Details | `/product/sample` (dynamic `/product/:id`) |
| Wishlist | `/wishlist` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Order Confirmation | `/order-confirmation` |
| Order Tracking | `/tracking` |
| Order History | `/orders` |
| Profile | `/profile` |
| Help & Support | `/help` |

Unknown routes display a not-found fallback. The navbar and footer appear on every route; document title is Mr.Mart. Search navigates with a query string; category links navigate with a category parameter. The cart count is a static zero placeholder, and links between checkout/account/order pages are clearly marked as previews. No real authentication, inventory, cart updates, payments or orders are implemented.

## Design system

The Sunny Sky palette is centralized in `src/styles/global.css`:

| Token | Color | Usage |
| --- | --- | --- |
| `--color-primary` | `#1E6FD9` | Navbar, primary buttons and wordmark |
| `--color-light-blue` | `#DCEEFF` | Cards, active navigation and tracking preview |
| `--color-yellow` | `#FFC93C` | Deal labels, ratings and highlights |
| `--color-orange` | `#FF7A2F` | Secondary buttons and offers |
| `--color-red` | `#D63A2F` | Sale, error and remove treatments |
| `--color-green` | `#1F7A3D` | Success and stock treatments |
| `--color-bg` | `#F5FAFF` | Page and wallpaper base |
| `--color-moustache` | `#4A2C17` | Logo moustache |
| `--color-text` | `#1F2937` | Body text |

Normal text contrast: white on primary blue 4.85:1, red 4.66:1, green 5.37:1; dark text on yellow 9.56:1, orange 5.65:1, light blue 12.38:1. Standard text links use darker blue #185DB8 because the exact primary blue on light blue is only 4.09:1. The navbar logo remains on a white surface. The original grocery SVG uses 15% opacity, and content surfaces remain nearly opaque or solid. The favicon uses blue to match the wordmark.

`StatusBadge.jsx` provides explicit visible labels and symbols for deals, offers, sale, stock, success and errors. The product and tracking pages contain clearly marked examples; no real stock, ratings, offers or order data is implied. Error/success and remove styles are ready for future functional pages. Use explicit text such as Remove, Error or Success when using these styles.

Body text defaults to 17px (minimum 16px), interactive controls target 48px, and layouts wrap on smaller screens. Semantic landmarks, keyboard focus, skip navigation, and reduced motion are retained. Full WCAG conformance requires browser and assistive-technology testing.

## Next development stage

Replace placeholder page bodies with real designs and connect a product catalogue, account system, cart and order services. Keep shared layout and tokens consistent. All prices, stock and delivery details should remain unclaimed until real data is available.

## Brand update

The reusable `src/components/Logo.jsx` renders the blue Mr.Mart wordmark with an original inline dark brown handlebar mustache. Use `size="tiny"`, `size="medium"` or `size="big"`. It links to Home with the accessible name Mr.Mart home. The navbar animation honors reduced-motion preferences. Baloo 2 is loaded from Google Fonts when online; local rounded/system fonts are fallbacks. `public/favicon.svg` is the matching browser icon. The existing grocery wallpaper and all 14 routes are retained.

### Home page update
Seven sections use the existing product and category data. Home search navigates to the existing search preview; category links open Categories. The CartProvider shares item quantities and shows an accessible toast. Cart state is session-only (reset on refresh); the Cart and checkout pages remain previews. Delivery checking uses an exact, case-insensitive city match for Rawalpindi, Islamabad and Lahore. Delivery pricing and timing are illustrative prototype terms, not a live service. Run `npm install` and `npm run dev` from the directory containing package.json.

### Authentication demo
Use ayesha@example.com / DEMO_ONLY_1 (or the other fictional users in src/data/users.js). Sign-up creates a session-only account; it can be reused until the page is refreshed. Remember me stores only the selected sample account ID locally, not passwords. This is a front-end educational prototype, not secure authentication. Profile and order history retain their existing placeholder content.

## Catalogue and search
- `/categories` shows the nine existing categories with live product counts. Both Home and Categories use a shared CategoryCard with live product counts. Rice, Flour & Sugar is the category name throughout.
- `/search?q=milk` searches names, categories and descriptions. Category filters accept names or original IDs. Multiple categories use repeated `category` parameters; other parameters are `min`, `max`, `stock=1`, `rating`, `sort` (`low`, `high`, `rating`, `name`). Price filtering and sorting use the current sale price where applicable. Apply price commits the entered range.
- Shared search boxes store up to five recent queries locally in the browser. Results use a simulated 500 ms loading state. Product links open a basic selected-product view; full product detail and cart pages are not yet developed.

### Product photos
Place JPG files in `public/images/products/` with names such as `01-mangoes.jpg`. The Vite photo index matches the numeric prefix to the product ID automatically, including leading zeroes. Restart the dev server if a newly added file does not appear. Run `npm run check-images` to report matched, missing, invalid and duplicate files. ProductImage falls back to the original SVG or emoji. Cart and checkout previews display current cart items; Order History shows the signed-in demo user's sample orders. Wishlist remains a placeholder until saved-item functionality is implemented.

### Product details and wishlist
- Open `/product/2` for a regular product, `/product/1` for a sale, or `/product/9` for an out-of-stock example.
- Select 1–10 units, add the quantity to the cart, or toggle the wishlist heart. Product and related-product photos use the existing ProductImage component.
- `/wishlist` displays saved products. Wishlist IDs are stored in localStorage under `mr-mart-wishlist` and restored after refresh; this is browser-local demo state, not an account-synced database. Remove provides a seven-second Undo. Moving all in-stock items adds one unit each to the cart and removes those saved items, leaving unavailable items saved. The cart itself remains session-only.
- Delivery information is the same sample delivery policy as Home (estimated 60 minutes, free above PKR 2,000, cash on delivery).

## Complete shopping and account flow

Run from this folder (it contains `package.json`):

```sh
npm install
npm run dev
```

Demo login: `ayesha@example.com` / `DEMO_ONLY_1` (other fictional users are in `src/data/users.js`). Do not enter real passwords, card numbers, wallet numbers, addresses, or contact details. This is an educational client-side prototype, not a secure or production e-commerce service. Demo accounts, carts, addresses, order history and saved wishlists use browser storage; payment credentials are never saved or transmitted.

- Cart: `/cart`; quantities 1–10; remove with confirmation and Undo; clear with confirmation. PKR 150 delivery fee unless merchandise subtotal exceeds PKR 2,000. `MART10` discounts merchandise by 10%, before delivery. Cart and promo survive refresh.
- Checkout: `/checkout`; authentication required, including a return path from Login. Address selection, date and slot, payment and review. Some time slots are marked full for demonstration. No real payments, bookings, or deliveries take place.
- Order confirmation: `/order-confirmation/:orderNumber`; print the receipt or choose PDF in the browser's print dialog.
- Tracking: `/track/:orderNumber`; new orders progress every 12 seconds (Order Placed → Packed → Out for Delivery → Delivered). The demo clock runs from order creation, including elapsed time while away. Cancellation is only possible before packing. Previously supplied sample orders retain their recorded statuses and may lack delivery addresses or stage timestamps.
- History: `/orders`; only the current demo user's orders; filter, search and reorder. Reorder adds available products at current catalogue prices, capped at ten units per product.
- Profile: `/profile`; edit account, manage saved addresses, change demo password, logout.
- Help: `/help`; searchable FAQs and simulated support form with reference number.

Storage is local to this browser and is not a real backend. The 99 original products and their photo files are retained. Run `npm run check-images` to verify photo mapping. For an interactive smoke test: add three products, refresh the cart, try remove/undo and MART10, sign in from checkout, complete the three steps using Cash on Delivery, open the receipt, track the order, and check it appears in Order History. Then test address editing and FAQ/contact form validation. Use a fresh browser profile to reset all demo data.

## Visitor and usability additions

- Home opens for guests; cart/wishlist remain in browser storage during login, and guest checkout returns to Checkout after authentication.
- Delivery area preferences are saved locally for checkout; the Navbar has no delivery or text-size controls. Rawalpindi, Islamabad and Lahore are the served demo cities; Karachi and Peshawar remain browse-only.
- Checkout requires a PKR 500 merchandise subtotal before fees/discounts and a complete supported-city delivery address. Saved addresses are shared with Profile. Current-location uses optional browser geolocation and a local approximate city lookup, not a map or reverse-geocoding service. Verify the inferred city manually.
- Forgot/reset password is simulated; no email is sent. Use demo credentials only. Order ratings, addresses, account changes and preferences are stored in the browser. No real order, payment or account security is provided.
- Additional routes: /forgot-password, /reset-password, /about, /contact, /privacy, /terms, and a friendly unknown-route page.

### Shared business information
Edit `src/data/siteInfo.js` to update the business name, tagline, support email and hours, supported delivery cities, minimum order, delivery charge, free-delivery threshold and estimated delivery time. The policy pages, Help, and applicable store and checkout screens use these settings. Delivery areas for each city are defined in `src/data/delivery.js`.

## Mobile app experience

On phones (screens narrower than 768px) the site behaves like a grocery app; wide screens keep the website layout.

- **Bottom tab bar** (`src/components/BottomNav.jsx`): Home, Categories, Cart, Wishlist, Account, with cart and wishlist badges. Hidden on Checkout.
- **Compact sticky header**: logo, a "Deliver to" area chip that opens the delivery-area sheet, a back button on inner pages, and an always-visible search bar.
- **Account tab** (`/account`, `src/pages/Account.jsx`): profile card or log in/sign up, orders, tracking, wishlist, delivery area, help and policy pages, an Install app option and logout. It replaces the footer links on phones.
- **Layout**: 3×3 category tiles and swipeable product carousels on Home, a two-column product grid, a sticky Add to Cart bar on product pages, and a bottom-sheet delivery dialog.
- **Installable (PWA)**: `public/manifest.webmanifest`, icons in `public/icons/`, and a service worker (`public/sw.js`, registered from `src/pwa.js`). On Android/Chrome use "Install app"; on iPhone use Safari → Share → Add to Home Screen.
- All mobile styles live in `src/styles/mobile.css`.
