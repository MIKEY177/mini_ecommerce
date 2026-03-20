import { useState, useEffect } from "react";
import "./index.css"

import { ProductsCard } from "./components/ProductCard.jsx"
import { CategoryFilter } from "./components/CategoryFilter.jsx";

export const App = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");


  const handleFetch = () => {
    fetch("https://dummyjson.com/products")
      .then(res => {
        if (!res.ok) {
          throw new Error("No Products are currently available.");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  const handleFetchCategories = () => {
    fetch("https://dummyjson.com/products/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(() => setCategories([]));
  };

  useEffect(() => {
    const timer = setTimeout(() => {

      handleFetch();
      handleFetchCategories();

    }, 1600);

    return () => clearTimeout(timer);

  }, [] );  

  const filteredProducts = selectedCategory === "all" ? products : products.filter(product => product.category === selectedCategory);
  const categoriesInStock = [...new Set(products.map(p => p.category))];
  const availableCategories = categories.filter(cat => categoriesInStock.includes(cat.slug));

  return (
    <main>
      <nav className="nav-filtration">
        <p>Category Filters:</p>
        <CategoryFilter categories={availableCategories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory}/>
      </nav>
      <div className="all-products-container"> 
        {loading ? (
          <p className="products-loading-text">Loading Products...</p>

        ) : error ? (
          <p className="products-error-text">{error}</p>

        ) : (
          filteredProducts.map(product => (
            <ProductsCard key={product.id} product={product}/>
          ))
        )}
      </div>
    </main>
  )
}