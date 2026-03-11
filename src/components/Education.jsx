import React from 'react';

function Education({ theme }) {
    return (
        <section className={`p-8 backdrop-blur-xl rounded-[2rem] border transition-all duration-500 h-full text-left ${theme === 'dark' ? 'bg-[#26111a]/80 border-[#880e4f] shadow-[0_4px_15px_rgba(194,24,91,0.3)] hover:shadow-[0_4px_20px_rgba(194,24,91,0.5)]' : 'bg-white/60 border-[#f8bbd0] shadow-[0_4px_15px_rgba(244,143,177,0.2)] hover:shadow-[0_4px_20px_rgba(244,143,177,0.4)]'}`}>
            <h2 className={`text-sm font-bold tracking-[0.2em] mb-5 uppercase ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Освіта</h2>
            <div className="space-y-4">
                <h3 className={`text-base font-bold uppercase tracking-wide leading-tight ${theme === 'dark' ? 'text-[#fce4ec]' : 'text-[#c2185b]'}`}>НУ "Львівська Політехніка"</h3>
                <div className={`space-y-2 text-[15px] font-light leading-relaxed ${theme === 'dark' ? 'text-[#fce4ec]/80' : 'text-[#4a0414]/80'}`}>
                    <p><strong className={`font-medium ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Галузь:</strong> Інформаційні технології</p>
                    <p><strong className={`font-medium ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Спеціальність:</strong> Кібербезпека та захист інформації</p>
                    <p><strong className={`font-medium ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Факультет:</strong> Інститут комп'ютерних технологій, автоматики та метрології</p>
                </div>
                <div className={`pt-4 border-t mt-4 ${theme === 'dark' ? 'border-[#880e4f]/50' : 'border-[#f8bbd0]/50'}`}>
                    <p className={`text-xs italic leading-none mb-1.5 ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>2023 — Теперішній час</p>
                    <p className={`text-xs uppercase tracking-widest font-semibold ${theme === 'dark' ? 'text-[#fce4ec]/70' : 'text-[#c2185b]/80'}`}>Незакінчена вища освіта (Бакалавр)</p>
                </div>
            </div>
        </section>
    );
}

export default Education;