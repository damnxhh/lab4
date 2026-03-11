import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const themeClasses = theme === 'light' 
    ? "bg-gradient-to-br from-pink-200 via-pink-50 to-rose-200 text-pink-900 selection:bg-pink-300 selection:text-pink-900"
    : "bg-gradient-to-br from-[#14080e] via-[#2a0f18] to-[#14080e] text-[#fce4ec] selection:bg-[#c2185b] selection:text-white";

  return (
    <div className={`min-h-screen transition-colors duration-500 py-16 px-4 font-sans ${themeClasses}`}>
      <div className="max-w-6xl mx-auto space-y-10">
        <Header toggleTheme={toggleTheme} theme={theme} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          <div className="lg:col-span-2 space-y-10">
            <About theme={theme} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <Experience theme={theme} />
              <Education theme={theme} />
            </div>
            <Skills theme={theme} />
          </div>

          <div className="lg:col-span-1">
            <Reviews theme={theme} />
          </div>

        </div>
        
        <Footer theme={theme} />
      </div>
      <ContactForm theme={theme} />
    </div>
  );
}

export default App;