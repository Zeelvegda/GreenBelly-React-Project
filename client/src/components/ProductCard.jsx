import { useCart } from '../context/CartContext.jsx';

function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-meta">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-row">
          <span className="price">₹{product.price.toFixed(2)}</span>
          <button onClick={() => addItem(product)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
