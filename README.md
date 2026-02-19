# Product Recommendation System

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-4.4.5-purple)


> This is a simple project for React.js basic training. It demonstrates fundamental React concepts including components, hooks, state management, and API integration.

## About The Project

This is a **Product Recommendation System** built with React.js as a training project. It fetches product data from [FakeStoreAPI](https://fakestoreapi.com) and provides various filtering and recommendation features.

The project demonstrates:
- React components and hooks
- State management with useState and useEffect
- API integration with Axios
- Debounced search functionality
- Responsive design with CSS

## Features

- ✅ Fetch products from FakeStoreAPI
- ✅ Filter products by category
- ✅ Filter products by price range ($50 - $150)
- ✅ Search products with debounce (500ms delay)
- ✅ View similar products based on category
- ✅ Add/remove products from shopping cart
- ✅ Persist cart data in localStorage
- ✅ Responsive design for mobile and desktop

## Built With

- React.js
- Vite
- Axios

## Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

Before you begin, make sure you have Node.js installed on your system.

**Check if Node.js is installed:**
```bash
node --version
npm --version
```

Installation
Clone the repository

```bash
git clone https://github.com/your-username/product-recommendation-system.git
```

Navigate to project directory

```bash
cd product-recommendation-system
```
Install dependencies

```bash
npm install
```
This will install all required packages including:

axios (for API calls)

react and react-dom

Other development dependencies

Running the Project
Start the development server

```bash
npm run dev
```
Open your browser

The terminal will show a local URL (usually http://localhost:5173). Open it in your browser.
