import { useState, useEffect } from "react";
import "./index.css"

import { ProductsCard } from "./components/ProductCard";

export const App = () => {

  const [products, setProducts] = useState([]);
  const isShown = true;

  const handleFetch = () => {
    fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then((data) => setProducts(data.products));    
  };

  useEffect(() => {
    const timer = setTimeout(() => {

      handleFetch();

    }, 800);

    return () => clearTimeout(timer);

  }, [] );  

  return (
    <div className="all-products-container">
      {isShown ? (products.map((product) => (
        <ProductsCard key={product.id} product={product}/>
      ))):(
          <p>No hay productos</p>
        )
      }
    </div>
  )
}