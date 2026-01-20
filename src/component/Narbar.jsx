import { Link } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl">
            <Briefcase className="text-blue-500" />
            <span>Pacemakers</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 text-slate-300 font-medium">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/blog" className="hover:text-white transition">Blog</Link>
            <Link to="/about" className="hover:text-white transition">About</Link>
            </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-300 cursor-pointer">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-4">
          <Link to="/" className="block text-slate-300">Home</Link>
          <Link to="/blog" className="block text-slate-300">Blog</Link>
          <Link to="/about" className="block text-slate-300">About</Link>
         </div>
      )}
    </nav>
  );
}