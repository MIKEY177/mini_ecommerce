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
  const [onlyDiscount, setOnlyDiscount] = useState(false);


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

  const filteredProducts = products.filter(product => {
    // Filtro categoría
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    // Filtro descuento (No realiza ningún cambio, pues los productos de dummyJson tienen todos descuento).
    const matchesDiscount = onlyDiscount ? product.discountPercentage > 0 : true;

    return matchesCategory && matchesDiscount;

  });


  const categoriesInStock = [...new Set(products.map(p => p.category))];
  const availableCategories = categories.filter(cat => categoriesInStock.includes(cat.slug));

  console.log({
  total: products.length,
  filtrados: filteredProducts.length,
  checkActivo: onlyDiscount,
  categoria: selectedCategory
});

  return (
    <main>
      <nav className="nav-filtration">
        <section className="category-filters">
          <p>Category Filters:</p>
          <CategoryFilter categories={availableCategories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory}/>
        </section>
        <section className="discount-filters">
          <label htmlFor="discount">Show discount products only:</label>
          <input type="checkbox" id="discount" checked={onlyDiscount} onChange={(e) => setOnlyDiscount(e.target.checked)}/>
        </section>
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