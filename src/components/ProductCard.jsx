export function ProductsCard({ product }) {
    return (
        <div className="product-card" key={product.id}>
          <p>{product.title}</p>
        </div>
    );
}