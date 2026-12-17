# Little Looks – Next.js

Kids fashion collection page built with **Next.js 14 (App Router) + React 18**.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Structure
```
app/layout.js, app/page.js, app/globals.css   Next.js app shell and styles
components/App.jsx                            page state (client component): filters, sort, nav, cart, wishlist, theme
components/                                   Header, Hero, Filters, ProductCard, ProductModal, CartDrawer, Sections, Footer
lib/data.js                                   products, menu, photo mapping, helpers
public/images/                                product and section photos
```

## Features
Menu links that filter products, filters (stock, gender, age, price), sorting, load more,
product popup with sizes, cart drawer, wishlist, search, dark/light mode, animations.
Wishlist, cart and theme are saved in the browser (localStorage).

## Deploy (Vercel)
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repository and click **Deploy**.

Product data is mock data. Use only photos you have the right to use.
