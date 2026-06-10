import { useMemo } from 'react';
import ProductCard from '../components/ProductCard.jsx';

const menuItems = [
  { id: 'm1', name: 'Breakfast Burrito', description: 'Eggs, spinach, and pico de gallo.', price: 199, category: 'breakfast', image: 'https://images.unsplash.com/photo-1512058564366-c9e7b4f7d2a5?auto=format&fit=crop&w=800&q=80' },
  { id: 'm2', name: 'Power Salad', description: 'Kale, roasted carrots, chickpeas and tahini.', price: 299, category: 'salads', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80' },
  { id: 'm3', name: 'Veggie Sandwich', description: 'Whole grain bread, hummus, and roasted vegetables.', price: 229, category: 'lunch', image: 'https://images.unsplash.com/photo-1563805042-7684bfb6a940?auto=format&fit=crop&w=800&q=80' },
  { id: 'm4', name: 'Berry Smoothie', description: 'Strawberry, blueberry, and oat milk.', price: 149, category: 'drinks', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80' },
  { id: 'm5', name: 'Chocolate Cake', description: 'Rich cocoa cake with berry compote.', price: 189, category: 'desserts', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80' }
];

function Menu() {
  const filtered = useMemo(() => menuItems, []);

  return (
    <section className="page-section">
      <div className="section-header">
        <h2>Our Menu</h2>
        <p>Choose from healthy plates, refreshing drinks, and sweet treats.</p>
      </div>
      <div className="products-grid">
        {filtered.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

export default Menu;
