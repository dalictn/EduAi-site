import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import VisionMissionValues from './sections/VisionMissionValues';
import Challenges from './sections/Challenges';
import Solution from './sections/Solution';
import Programmes from './sections/Programmes';
import Impact from './sections/Impact';
import Partnerships from './sections/Partnerships';
import GeographicFootprint from './sections/GeographicFootprint';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <VisionMissionValues />
        <Challenges />
        <Solution />
        <Programmes />
        <Impact />
        <Partnerships />
        <GeographicFootprint />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
