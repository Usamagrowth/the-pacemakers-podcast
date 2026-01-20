import { Check, Zap, Shield, Star } from 'lucide-react';

export default function Hero() {
  const tiers = [
    { name: "Starter", price: "0", icon: <Zap />, features: ["Basic Consulting", "Community Access"] },
    { name: "Partner", price: "5000", icon: <Star />, features: ["Free Job Posts", "Strategy Session", "Priority Support"], popular: true },
    { name: "Enterprise", price: "15000", icon: <Shield />, features: ["Ad Placements", "Brand Spotlight", "24/7 Support"] }
  ];

  return (
    <div className="bg-slate-950 pt-24 min-h-screen">
    <section className="text-center py-20 px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
          Grow Your <span className="text-blue-500">Business</span> Faster.
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
          The ultimate hub for entrepreneurs. Get expert consultation, advertise your brand, and find the best talent.
        </p>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform cursor-pointer">
          Get Started Now
        </button>
      </section>

      {/* Pricing Tiers Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-3 ">
          {tiers.map((tier, index) => (
            <div key={index} className={`p-8 rounded-3xl border ${tier.popular ? 'border-blue-500 bg-slate-900 ring-4 ring-blue-500/20' : 'border-slate-800 bg-slate-900/50'} text-white relative`}>
              {tier.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 px-4 py-1 rounded-full text-xs font-bold">MOST POPULAR</span>}
              <div className="text-blue-500 mb-4">{tier.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="text-4xl font-bold mb-6">₦{tier.price}<span className="text-lg text-slate-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-300">
                    <Check size={18} className="text-blue-500" /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-bold transition ${tier.popular ? 'bg-blue-600 hover:bg-blue-700' : 'border border-slate-700 hover:bg-slate-800'}`}>
                Select {tier.name}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}