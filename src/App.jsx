import { useState, useEffect } from "react";
import "./index.css"

import { ProductsCard } from "./components/ProductCard.jsx"
import { CategoryFilter } from "./components/CategoryFilter.jsx";
import { SearchBar } from "./components/SearchBar.jsx";

export const App = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [sortBy, setSortBy] = useState("none");
  const [selectedProduct, setSelectedProduct] = useState(null);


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


  const filteredProducts = products
    .filter(product => {
      // Filtro categoría
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      // Filtro descuento (No realiza ningún cambio, pues los productos de dummyJson tienen todos descuento).
      const matchesDiscount = onlyDiscount ? product.discountPercentage > 0 : true;
      // Filtro busqueda
      const matchesSearch = product.title.toLowerCase().includes(busqueda.toLowerCase());

      return matchesCategory && matchesDiscount && matchesSearch;
    })
    .sort((a, b) => {

      const priceWithDiscount = (product) => (product.price) - (product.price * (product.discountPercentage / 100));

      if (sortBy === "price-asc") return priceWithDiscount(a) - priceWithDiscount(b);
      if (sortBy === "price-desc") return priceWithDiscount(b) - priceWithDiscount(a);
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    }
  );


  const categoriesInStock = [...new Set(products.map(p => p.category))];
  const availableCategories = categories.filter(cat => categoriesInStock.includes(cat.slug));
  const calculateFinalPrice = (price, discount) => {
    const finalPrice = price - (price * (discount / 100));
    return finalPrice.toFixed(2);
  };

  // console.log({
  //   total: products.length,
  //   filtrados: filteredProducts.length,
  //   checkActivo: onlyDiscount,
  //   categoria: selectedCategory
  // });

  return (
    <>
      <main>
        <nav className="nav-filtration">
          <section className="search-filters">
            <SearchBar onSearch={setBusqueda}/>
          </section>
          <section className="category-filters">
            <p>Category Filters:</p>
            <CategoryFilter categories={availableCategories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory}/>
          </section>
          <section className="discount-filters">
            <label htmlFor="discount">Show discount products only:</label>
            <input type="checkbox" id="discount" checked={onlyDiscount} onChange={(e) => setOnlyDiscount(e.target.checked)}/>
          </section>
          <section className="sort-filters">
            <p>Order by:</p>
            <select className="sort-input" onChange={(e) => setSortBy(e.target.value)}>
              <option value="none">Default</option>
              <option value="price-asc">Price, Ascending</option>
              <option value="price-desc">Price, Descending</option>
              <option value="rating">Best Rating</option>
            </select>
          </section>
        </nav>
        <div className="all-products-container"> 
          {loading ? (
            <p className="products-loading-text">Loading Products...</p>

          ) : error ? (
            <p className="products-error-text">{error}</p>

          ) : (
            filteredProducts.map(product => (
              <div key={product.id} onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                <ProductsCard key={product.id} product={product}/>
              </div>
            ))
          )}
        </div>
      </main>
      {selectedProduct && (
        <div className="modal" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>X</button>
            <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
            <h2>{selectedProduct.title}</h2>
            <p>{selectedProduct.description}</p>
            <div className="product-info">
              <p>Price: <br/>${calculateFinalPrice(selectedProduct.price, selectedProduct.discountPercentage)}</p>
              <p>Rating: <br/>⭐{selectedProduct.rating}</p>
              <p>Brand: <br/>{selectedProduct.brand}.</p>
              <p>Stock: <br/>{selectedProduct.stock} units.</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}