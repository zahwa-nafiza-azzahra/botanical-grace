import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-cream dark:bg-forest min-h-screen transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
