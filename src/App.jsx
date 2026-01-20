import { Routes, Route} from 'react-router-dom';
import Navbar from './component/Narbar';
import Hero from './component/Hero';
import AboutSection from './component/AboutSection';
const Home = () => <div><Navbar /> <Hero /> <AboutSection /></div>
const Blog = () => <div className="pt-24 p-10">Blog Page Content</div>;
const About = () => <div className="pt-24 p-10">About Page Content</div>;

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<div className="pt-24 text-center">Page Not Found</div>} />
      </Routes>
  );
}