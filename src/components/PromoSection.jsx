const PromoSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* App Download Card */}
          <div className="relative glass rounded-3xl overflow-hidden p-8 md:p-10">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-600/10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
                📱 Mobile App
              </span>
              <h3 className="text-3xl font-bold font-['Poppins'] text-white mb-3">
                Download Our App & Get <span className="gradient-text">20% OFF</span>
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Order faster, track in real-time, and unlock exclusive app-only deals. Available on iOS and Android.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-2xl transition-all hover:-translate-y-0.5">
                  <span className="text-2xl">🍎</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-400">Download on the</div>
                    <div className="font-semibold text-sm">App Store</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-2xl transition-all hover:-translate-y-0.5">
                  <span className="text-2xl">🤖</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-400">Get it on</div>
                    <div className="font-semibold text-sm">Google Play</div>
                  </div>
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10">
                <div className="flex -space-x-2">
                  {['47', '45', '68'].map((id) => (
                    <img key={id} src={`https://i.pravatar.cc/32?img=${id}`} alt="user" className="w-8 h-8 rounded-full border-2 border-[#1a0a00]" />
                  ))}
                </div>
                <div className="text-sm">
                  <span className="text-white font-semibold">500K+</span>
                  <span className="text-gray-400"> happy users already</span>
                </div>
              </div>
            </div>
          </div>

          {/* Special Offer Card */}
          <div className="relative glass rounded-3xl overflow-hidden p-8 md:p-10">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-600/10"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <span className="text-purple-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
                🎉 Limited Time Offer
              </span>
              <h3 className="text-3xl font-bold font-['Poppins'] text-white mb-3">
                First Order
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Completely FREE</span>
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                New to Foodie? Your first order is on us! No delivery fee, no minimum order — just pure deliciousness.
              </p>

              {/* Promo code */}
              <div className="flex items-center gap-3 bg-white/5 border border-dashed border-purple-500/40 rounded-2xl p-4 mb-6">
                <div className="flex-1">
                  <div className="text-xs text-gray-500 mb-1">Your promo code</div>
                  <div className="text-purple-400 font-bold text-xl tracking-widest">FREEFOOD</div>
                </div>
                <button className="bg-purple-500 hover:bg-purple-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors">
                  Copy
                </button>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-4 rounded-2xl font-bold text-base transition-all hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5">
                Claim Free Order 🎁
              </button>

              <p className="text-gray-600 text-xs text-center mt-3">
                *Valid for new users only. One-time use. Terms apply.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PromoSection;
