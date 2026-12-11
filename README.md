# ShopEase

An e-commerce front end built with React and Vite. Browse fashion, electronics and grocery products and manage a shopping cart.

## Features

- Home page with a "Shop Now" link
- Three categories: Fashion, Electronics and Grocery
- Add items to the cart and remove them
- Live cart count in the navigation bar and a total price in the cart
- Cart is saved in the browser (`localStorage`), so it stays after a refresh
- Client-side routing with React Router

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Context API for cart state
- CSS
- Oxlint

## Getting Started

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
git clone https://github.com/Sri-Lakshmi-Meghana/Ecommerce-Website.git
cd Ecommerce-Website
npm install
npm run dev
```

Open the local address shown in the terminal (usually http://localhost:5173).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with Oxlint |

## Project Structure

```
public/Fashion.jpa/   Product images (all categories)
src/
  main.jsx            App entry point
  App.jsx             Header, content and footer
  Webrouter.jsx       Routes
  Weblink.jsx         Navigation links
  Service.jsx         Cart context and storage
  Home.jsx            Home page
  Fashion.jsx         Fashion products
  Electronics.jsx     Electronics products
  Grocery.jsx         Grocery products
  Cart.jsx            Shopping cart
```

## Deployment (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` should contain `/* /index.html 200` so that page refreshes work

## Author

[Sri Lakshmi Meghana](https://github.com/Sri-Lakshmi-Meghana)
