const Hero = ({ onOrderNow }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f] via-[#1a0a00] to-[#0f0f0f]"></div>

      {/* Glowing orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-red-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#FF6B35 1px, transparent 1px), linear-gradient(90deg, #FF6B35 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-green-400">Now Delivering in 30 min</span>
              <span className="text-gray-400">→</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-['Poppins'] leading-tight">
                <span className="text-white">Delicious</span>
                <br />
                <span className="gradient-text">Food</span>
                <span className="text-white"> At Your</span>
                <br />
                <span className="text-white">Doorstep</span>
              </h1>
            </div>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg">
              Order from 1,200+ restaurants. Fresh, hot, and delivered fast to your door — with real-time tracking and exclusive deals every day.
            </p>

            {/* Search bar */}
            <div className="flex items-center gap-3 glass p-2 rounded-2xl max-w-lg">
              <div className="flex items-center gap-2 flex-1 px-3">
                <svg className="w-5 h-5 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Enter your delivery address..."
                  className="bg-transparent text-white placeholder-gray-500 outline-none text-sm flex-1 py-2"
                />
              </div>
              <button
                onClick={onOrderNow}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/40 btn-pulse whitespace-nowrap"
              >
                Find Food 🍕
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-8 pt-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">500K+</div>
                <div className="text-xs text-gray-500 mt-0.5">Happy Users</div>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1200+</div>
                <div className="text-xs text-gray-500 mt-0.5">Restaurants</div>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">4.9★</div>
                <div className="text-xs text-gray-500 mt-0.5">App Rating</div>
              </div>
            </div>
          </div>

          {/* Right - Hero Image / Visual */}
          <div className="relative flex items-center justify-center">
            {/* Circular backdrop */}
            <div className="absolute w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-orange-500/30 to-red-600/20 rounded-full blur-2xl"></div>

            {/* Main hero image */}
            <div className="relative float-anim">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-orange-500/30 shadow-2xl shadow-orange-500/20">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop"
                  alt="Delicious food"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -left-8 glass px-4 py-3 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍔</span>
                  <div>
                    <div className="text-xs font-bold text-white">Order Placed!</div>
                    <div className="text-xs text-gray-400">2 min ago</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-8 glass px-4 py-3 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Delivered! 🎉</div>
                    <div className="text-xs text-gray-400">On time delivery</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-14 glass px-3 py-2 rounded-xl shadow-xl">
                <div className="text-center">
                  <div className="text-lg font-bold gradient-text">4.9</div>
                  <div className="text-yellow-400 text-xs">★★★★★</div>
                  <div className="text-xs text-gray-400">Rating</div>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] border border-orange-500/20 rounded-full spin-slow"></div>
            <div className="absolute w-[340px] h-[340px] md:w-[480px] md:h-[480px] border border-red-500/10 rounded-full spin-slow" style={{ animationDirection: 'reverse' }}></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-500 text-xs">Scroll to explore</span>
        <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
