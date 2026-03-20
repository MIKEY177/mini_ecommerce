export function ProductsCard({ product }) {

    const priceWithDiscount = (product.price) - (product.price * (product.discountPercentage / 100));

    return (
        <div className="product-card" key={product.id}>
            <figure className="product-thumbnail">
                <img className="product-thumbnail-img" src={product.thumbnail} alt="" />
            </figure>
            <p className="product-name">{product.title}.</p>
            {product.discountPercentage > 0 ? (
                <>
                    <div className="product-both-price-and-discount">
                        <div className="red-line">${product.price}</div>
                        <p className="product-og-price-but-w-discount">${product.price}</p>
                        <p className="product-discount-price">${priceWithDiscount.toFixed(2)}</p>
                    </div>
                    <p className="product-discount">{product.discountPercentage}% Off.</p>
                </>
            ) : (
                <p className="og-price">{product.price}</p>
            )}
            <p className="product-rating">⭐{product.rating}</p>
        </div>
    );
}