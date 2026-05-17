# Sembark Project

A responsive e-commerce product application built using React, TypeScript, Tailwind CSS, Context API, and React Router DOM.

---

# Features Implemented

## Cypress
- Setup cypress for basic page testing

## Product Listing Page

- Fetch products from API
- Responsive product grid layout

---

## Product Detail Page

- Dynamic routing using product ID
- Product image preview
- Product description
- Product pricing
- Add To Cart functionality
- Go To Cart button if product already exists in cart

---

## Cart Functionality

- Show added product in cart
- Remove product from cart
- Quantity increase/decrease
- Cart total item count
- Cart total price calculation
- Remove confirmation popup
- Persistent cart using localStorage

---

## Filtering & Sorting

### Category Filter

- Single category selection
- Dynamic filtering using query params

### Sorting

- Price Low To High
- Price High To Low

## Loading & Empty States

- Loading state while fetching API
- Empty state when no products available

---

## Responsive UI

- Fully responsive design
- Mobile-friendly layout
- Tailwind CSS utility classes used

---

# Tech Stack

- React JS
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- Context API

---

# API Used

https://api.escuelajs.co/api/v1

---

# Project Structure
src/
│
├── components/
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   ├── FilterSidebar.tsx
│   ├── SortDropdown.tsx
│   └── CartItem.tsx
│
├── context/
│   └── CartContext.tsx
│
├── pages/
│   ├── Home.tsx
│   ├── ProductDetail.tsx
│   └── Cart.tsx
│
├── routes/
│   └── AppRoutes.tsx
│
├── services/
│   └── api.ts
│
├── types/
│   └── product.ts
│
├── App.tsx
└── index.tsx


# Author

Sakshi Jain