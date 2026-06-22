import { useState } from 'react';
import { popularDishes } from '../data/data';

const DishCard = ({ dish, onAddToCart }) => {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="glass rounded-3xl overflow-hidden card-hover group">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

        {/* Badge */}
        <span className={`absolute top-3 left-3 ${dish.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
          {dish.badge}
        </span>

        {/* Like button */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 w-9 h-9 glass rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg
            className={`w-4 h-4 transition-colors ${liked ? 'text-red-500 fill-red-500' : 'text-white'}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Bottom info strip */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
          <span className="glass text-white text-xs px-2 py-1 rounded-full">
            {dish.restaurant}
          </span>
          <span className="glass text-orange-300 text-xs px-2 py-1 rounded-full">
            {dish.calories} kcal
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-white font-bold text-base leading-tight">{dish.name}</h3>
            <span className="text-gray-500 text-xs">{dish.category}</span>
          </div>
        </div>

        {/* Rating & Time */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-white text-xs font-semibold">{dish.rating}</span>
            <span className="text-gray-500 text-xs">({dish.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs">{dish.time}</span>
          </div>
        </div>

        {/* Price & Add button */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-white">${dish.price}</span>
            {dish.originalPrice && (
              <span className="text-gray-500 text-sm line-through">${dish.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white scale-95'
                : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5'
            }`}
          >
            {added ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const PopularDishes = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Burger', 'Pizza', 'Sushi', 'Pasta', 'Tacos', 'Dessert'];

  const filtered = activeFilter === 'All'
    ? popularDishes
    : popularDishes.filter(d => d.category === activeFilter);

  return (
    <section className="py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3">
              🔥 Trending Now
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-['Poppins'] text-white">
              Popular <span className="gradient-text">Dishes</span>
            </h2>
          </div>
          <a href="#" className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1 transition-colors">
            View All Menu
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30'
                  : 'glass text-gray-400 hover:text-white hover:border-orange-500/30'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dish, i) => (
            <div key={dish.id} className="fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <DishCard dish={dish} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
