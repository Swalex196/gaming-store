# Gaming Store

A server-rendered e-commerce web app for gaming products, built with **Node.js, Express 5 and MongoDB (Mongoose)**.

## Features
- Product catalogue with listing, detail and admin edit pages
- User registration and login
- Admin panel for creating, editing and removing products
- Static pages: about and contact

## Tech stack
Node.js · Express · Mongoose · MongoDB Atlas · HTML/CSS views

## Getting started
```bash
git clone https://github.com/Swalex196/gaming-store.git
cd gaming-store
npm install
cp .env.example .env   # add your MongoDB connection string
npm start
```

## Project structure
```
models/    Mongoose schemas (Product, User)
views/     HTML pages
public/    Static assets (CSS)
server.js  Express app and routes
```
