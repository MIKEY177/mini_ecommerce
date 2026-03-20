import { useState, useEffect } from "react";
import "./index.css"

import { ProductsCard } from "./components/ProductCard.jsx"

export const App = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const handleFetch = () => {
    fetch("https://dummyjson.com/products")
      .then(res => {
        if (!res.ok) {
          throw new Error("Los Productos no están disponibles ahora mismo.");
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

  useEffect(() => {
    const timer = setTimeout(() => {

      handleFetch();

    }, 1600);

    return () => clearTimeout(timer);

  }, [] );  

  return (
    <main>
      <div className="all-products-container"> 
        {loading ? (
          <p className="products-loading-text">Cargando productos...</p>

        ) : error ? (
          <p className="products-error-text">{error}</p>

        ) : (
          products.map(product => (
            <ProductsCard key={product.id} product={product}/>
          ))
        )}
      </div>
    </main>
  )
}