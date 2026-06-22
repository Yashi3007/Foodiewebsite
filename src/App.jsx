import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import PopularDishes from './components/PopularDishes';
import Restaurants from './components/Restaurants';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import PromoSection from './components/PromoSection';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (dish) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === dish.id);
      if (existing) {
        return prev.map(i => i.id === dish.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const handleClear = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Hero onOrderNow={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })} />
      <Categories />
      <PopularDishes onAddToCart={handleAddToCart} />
      <HowItWorks />
      <Restaurants />
      <Testimonials />
      <PromoSection />
      <Footer />

      <CartSidebar
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </div>
  );
}

export default App;
