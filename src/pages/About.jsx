export default function About() {
  return (
    <div className="bg-slate-900 text-white pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-blue-500 font-bold tracking-widest mb-2 uppercase text-sm">Our Mission</h2>
            <h1 className="text-4xl font-bold mb-6">The Pacemakers Podcast & Proconnect Hub</h1>
            <p className="text-slate-400 leading-relaxed mb-6">
              Founded to bridge the gap between idea and execution, we provide a platform where businesses connect with 
              experts and investors. Our podcast brings you real stories from successful founders across Nigeria.
            </p>
            <div className="grid grid-cols-2 gap-6 text-center">
              <div className="p-4 bg-slate-800 rounded-2xl">
                <div className="text-3xl font-bold text-blue-500">100+</div>
                <div className="text-xs text-slate-400 uppercase">Members</div>
              </div>
              <div className="p-4 bg-slate-800 rounded-2xl">
                <div className="text-3xl font-bold text-blue-500">50+</div>
                <div className="text-xs text-slate-400 uppercase">Partners</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-800 h-96 rounded-3xl border border-slate-700 flex items-center justify-center text-slate-600">
            [Team Image Placeholder]
          </div>
        </div>
      </div>
    </div>
  );
}