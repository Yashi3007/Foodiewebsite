import { testimonials } from '../data/data';

const Testimonials = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3">
            ❤️ Customer Love
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-['Poppins'] text-white">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-gray-400 mt-4">Real reviews from our happy customers.</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="glass rounded-3xl p-6 card-hover fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Quote icon */}
              <div className="text-4xl text-orange-500/30 font-serif leading-none mb-4">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, idx) => (
                  <svg key={idx} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>

              {/* Dish */}
              <div className="flex items-center gap-2 mb-4 glass py-2 px-3 rounded-full w-fit text-xs text-orange-400">
                🍽️ {t.dish}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full border-2 border-orange-500/40 object-cover"
                />
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.date}</div>
                </div>
                {/* Verified badge */}
                <div className="ml-auto flex items-center gap-1 text-green-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating banner */}
        <div className="mt-12 glass rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-6xl font-bold gradient-text font-['Poppins']">4.9</div>
            <div>
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="text-white font-semibold">Overall Rating</div>
              <div className="text-gray-400 text-sm">Based on 47,000+ reviews</div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="glass px-5 py-3 rounded-2xl text-center">
              <div className="text-white font-bold text-lg">99%</div>
              <div className="text-gray-400 text-xs">On-time Delivery</div>
            </div>
            <div className="glass px-5 py-3 rounded-2xl text-center">
              <div className="text-white font-bold text-lg">98%</div>
              <div className="text-gray-400 text-xs">Satisfaction Rate</div>
            </div>
            <div className="glass px-5 py-3 rounded-2xl text-center">
              <div className="text-white font-bold text-lg">4.8</div>
              <div className="text-gray-400 text-xs">App Store Score</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
