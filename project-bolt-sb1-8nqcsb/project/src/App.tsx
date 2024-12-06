import { Hero } from './components/Hero';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <LoveLetterSection />
      <MemoriesSection />
      <Footer />
    </div>
  );
}

export default App;