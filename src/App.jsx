import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductCard } from './components/ProductCard';
import { SearchBar } from './components/SearchBar';
import { PriceFilter } from './components/PriceFilter';
import { CategoryFilter } from './components/CategoryFilter';
import { Cart } from './components/Cart';
import { SelectedProductDetailes } from './components/SelectedProductDetailes';
import { SimilarProducts } from './components/SimilarProducts';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 50, max: 150 });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [cart, setCart] = useLocalStorage('cart', []);
  const [loading, setLoading] = useState(true);

  // Get products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const storedProducts = localStorage.getItem('products');
        
        if (storedProducts) {
          setProducts(JSON.parse(storedProducts));
        } else {
          const response = await axios.get('https://fakestoreapi.com/products');
          setProducts(response.data);
          localStorage.setItem('products', JSON.stringify(response.data));
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...products];

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    filtered = filtered.filter(p => 
      p.price >= priceRange.min && p.price <= priceRange.max
    );

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, priceRange, searchTerm]);

  // Find similar products
  useEffect(() => {
    if (selectedProduct) {
      const similar = products.filter(p => 
        p.category === selectedProduct.category && 
        p.id !== selectedProduct.id
      );
      setSimilarProducts(similar);
    }
  }, [selectedProduct, products]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Recommendation System</h1>
      </header>

      <div className="main-container">
        {/* Sidebar */}
        <div className="sidebar">
          <Cart 
            cartItems={cart} 
            onRemoveFromCart={handleRemoveFromCart}
          />
          
          <PriceFilter onPriceChange={setPriceRange} />
          
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Main Content */}
        <div className="content">
          <SearchBar onSearch={setSearchTerm} />

          {selectedProduct && (
            <div className="selected-product">
              {/* <h1>{selectedProduct.title}</h1>
              <img src={selectedProduct.image} /> */}
              
              <SelectedProductDetailes selectedProduct={selectedProduct} onAddToCart={handleAddToCart} />
              
              {/* <ProductCard 
                  // // key={product.id}
                  // // product={product}
                  // onSelectProduct={setSelectedProduct}
                  // onAddToCart={handleAddToCart}
                /> */}

              <SimilarProducts 
                products={similarProducts}
                onSelectProduct={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            </div>
          )}

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard 
                  key={product.id}
                  product={product}
                  onSelectProduct={setSelectedProduct}
                  onAddToCart={handleAddToCart}
                />
              ))
            ) : (
              <p className="no-products">No products found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;