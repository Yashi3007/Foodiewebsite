import { restaurants } from '../data/data';

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden card-hover group cursor-pointer">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

        {/* Offer badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          🎁 {restaurant.offer}
        </div>

        {/* Status badge */}
        <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${restaurant.isOpen ? 'bg-green-500/80 text-white' : 'bg-gray-600/80 text-gray-200'}`}>
          {restaurant.isOpen ? '● Open' : '● Closed'}
        </div>

        {/* Logo */}
        <div className="absolute bottom-3 left-3 w-12 h-12 glass rounded-2xl flex items-center justify-center text-2xl shadow-lg">
          {restaurant.logo}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-white font-bold text-lg">{restaurant.name}</h3>
          <div className="flex items-center gap-1 text-yellow-400">
            <svg className="w-4 h-4 fill-yellow-400" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-sm font-semibold text-white">{restaurant.rating}</span>
            <span className="text-gray-500 text-xs">({restaurant.reviews.toLocaleString()})</span>
          </div>
        </div>

        <p className="text-gray-400 text-xs mb-4">{restaurant.cuisine}</p>

        {/* Info row */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-gray-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {restaurant.deliveryTime}
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span className={restaurant.deliveryFee === 'Free' ? 'text-green-400 font-semibold' : ''}>
              {restaurant.deliveryFee === 'Free' ? 'Free Delivery' : `Delivery: ${restaurant.deliveryFee}`}
            </span>
          </div>
          <div className="text-gray-400">
            Min: {restaurant.minOrder}
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-4">
          {restaurant.tags.map(tag => (
            <span key={tag} className="bg-white/5 text-gray-400 text-xs px-2 py-1 rounded-full border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Restaurants = () => {
  return (
    <section id="restaurants" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3">
              🏪 Top Picks
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-['Poppins'] text-white">
              Featured <span className="gradient-text">Restaurants</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-lg">
              Handpicked partners with the highest ratings and fastest delivery in your area.
            </p>
          </div>
          <a href="#" className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1 transition-colors">
            View All Restaurants
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Restaurants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurants.map((restaurant, i) => (
            <div key={restaurant.id} className="fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <RestaurantCard restaurant={restaurant} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Restaurants;
