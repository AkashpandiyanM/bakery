# Sweet Oven Bakery

A premium full stack bakery website featuring a modern bakery UI, React + Vite frontend, Node.js + Express backend, MongoDB database, JWT authentication, Stripe payment, Cloudinary image upload, Nodemailer emails, and Chart.js analytics.

## Features

- Elegant bakery design with white, cream, pink and brown palette
- Responsive mobile-first UI
- Dark mode toggle
- Product categories and detailed product pages
- User authentication and profile management
- Cart, wishlist, coupon, checkout and order tracking flows
- Admin-ready REST API for products, orders, coupons, blogs and banners
- MongoDB models for bakery data and user data

## Project Structure

- `frontend/` - React + Vite application
- `backend/` - Express server, controllers, routes, models

## Setup

1. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. Create `.env` in `backend/` using `.env.example`
3. Start backend:
   - `cd backend && npm run dev`
4. Start frontend:
   - `cd ../frontend && npm run dev`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/blogs`
- `GET /api/categories`

## Notes

This project includes UI scaffolding and API scaffolding for a premium bakery store. Add your MongoDB credentials, Cloudinary keys and Stripe keys to run payments and image uploads.
