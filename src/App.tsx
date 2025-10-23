import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Login from './components/Login';
import EventShowcase from './components/EventShowcase';
import Benefits from './components/Benefits';
import FutureGoals from './components/FutureGoals';
import DesignThinking from './components/DesignThinking';
import VideoDemo from './components/VideoDemo';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <VideoDemo />
  <Testimonials />
      <EventShowcase />
      <Benefits />
      <FutureGoals />
      <DesignThinking />
      <Login />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
