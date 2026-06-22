import { categories } from '../data/data';

const Categories = () => {
  return (
    <section id="menu" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3">
            What Are You Craving?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-['Poppins'] text-white">
            Browse by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Explore our wide variety of cuisines and food types. Something for every craving, every mood.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat, index) => (
            <div
              key={cat.id}
              className="group cursor-pointer fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="glass rounded-2xl p-4 flex flex-col items-center gap-3 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-orange-500/10">
                {/* Icon circle */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {cat.icon}
                </div>
                <div className="text-center">
                  <div className="text-white font-semibold text-sm">{cat.name}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{cat.count}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
