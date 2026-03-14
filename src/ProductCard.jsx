function ProductCard() {
  return (
    <div className="product-card">
      <img
        className="product-image"
        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
        alt="Wireless Headphones"
      />
      <h2 className="product-title">Wireless Headphones</h2>
      <p className="product-description">
        Comfortable and lightweight headphones with high-quality sound.
      </p>
      <p className="product-price">$59.99</p>
      <button className="product-button">Buy Now</button>
    </div>
  );
}

export default ProductCard;