import { stats } from '../data/data';

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      icon: "📍",
      title: "Choose Location",
      desc: "Enter your delivery address and we'll show you the best restaurants nearby.",
      color: "from-orange-500 to-red-500",
    },
    {
      step: "02",
      icon: "🍽️",
      title: "Pick Your Food",
      desc: "Browse menus, filter by cuisine, and add your favourite dishes to the cart.",
      color: "from-purple-500 to-pink-500",
    },
    {
      step: "03",
      icon: "💳",
      title: "Pay Securely",
      desc: "Choose from multiple payment methods. Safe, fast, and encrypted checkout.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      step: "04",
      icon: "🚀",
      title: "Fast Delivery",
      desc: "Track your order in real-time and enjoy hot, fresh food at your doorstep.",
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-['Poppins'] text-white">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Getting delicious food delivered to your door is just 4 easy steps away.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, i) => (
            <div key={step.step} className="relative fade-in-up" style={{ animationDelay: `${i * 0.15}s` }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-white/20 to-transparent z-0" style={{ width: 'calc(100% - 80px)', left: '80px' }}></div>
              )}

              <div className="glass rounded-3xl p-6 text-center hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-2 relative z-10">
                {/* Step number */}
                <div className="text-xs font-bold text-gray-600 mb-3 tracking-widest">{step.step}</div>

                {/* Icon */}
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-3xl shadow-lg mb-4`}>
                  {step.icon}
                </div>

                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="glass rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold gradient-text font-['Poppins']">{stat.value}</div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
