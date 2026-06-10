import ProductCard from '../components/ProductCard.jsx';

const featuredProducts = [
  {
    id: 'p1',
    name: 'Green Bowl',
    description: 'Fresh greens, quinoa, and house dressing.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p2',
    name: 'Avocado Toast',
    description: 'Smashed avocado with chili flakes and lemon.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p3',
    name: 'Mango Smoothie',
    description: 'Creamy mango blended with greek yogurt.',
    price: 139,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
  }
];

function Home() {
  return (
    <section className="page-section home-page">
      <div className="hero-panel">
        <div>
          <span className="eyebrow">Welcome to Green Belly Cafe</span>
          <h2>Healthy meals made to energize your day.</h2>
          <p>Explore seasonal bowls, fresh snacks, classic sandwiches, and crafted drinks.</p>
        </div>
      </div>

      <div className="section-block">
        <div className="section-header">
          <h3>Featured items</h3>
          <p>Popular selections from our menu, ready for you.</p>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
