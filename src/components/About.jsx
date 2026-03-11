import React from 'react';

function About({ theme }) {
    return (
        <section className={`p-8 backdrop-blur-xl rounded-[2rem] border transition-all duration-500 ${theme === 'dark' ? 'bg-[#26111a]/80 border-[#880e4f] shadow-[0_4px_15px_rgba(194,24,91,0.3)] hover:shadow-[0_4px_20px_rgba(194,24,91,0.5)]' : 'bg-white/60 border-[#f8bbd0] shadow-[0_4px_15px_rgba(244,143,177,0.2)] hover:shadow-[0_4px_20px_rgba(244,143,177,0.4)]'}`}>
            <h2 className={`text-sm font-bold tracking-[0.2em] mb-4 uppercase ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Про мене</h2>
            <p className={`text-lg leading-relaxed font-light ${theme === 'dark' ? 'text-[#fce4ec]/90' : 'text-[#4a0414]/90'}`}>
                Я комунікабельна, креативна та цілеспрямована вебдизайнер-початківець. Легко знаходжу спільну мову з людьми, вмію працювати в команді та швидко навчаюся новому. Маю розвинене почуття стилю і щиро захоплююся створенням сучасних та естетичних інтерфейсів. Адекватно сприймаю фідбек і готова вкладати максимум зусиль у розвиток.
            </p>
        </section>
    );
}

export default About;