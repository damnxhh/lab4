import React from 'react';

function Experience({ theme }) {
    return (
        <section className={`p-8 backdrop-blur-xl rounded-[2rem] border transition-all duration-500 h-full ${theme === 'dark' ? 'bg-[#26111a]/80 border-[#880e4f] shadow-[0_4px_15px_rgba(194,24,91,0.3)] hover:shadow-[0_4px_20px_rgba(194,24,91,0.5)]' : 'bg-white/60 border-[#f8bbd0] shadow-[0_4px_15px_rgba(244,143,177,0.2)] hover:shadow-[0_4px_20px_rgba(244,143,177,0.4)]'}`}>
            <h2 className={`text-sm font-bold tracking-[0.2em] mb-5 uppercase ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Досвід та Курси</h2>
            <div className="space-y-6 text-left">
                <div>
                    <h3 className={`text-base font-bold uppercase tracking-wide ${theme === 'dark' ? 'text-[#fce4ec]' : 'text-[#c2185b]'}`}>Досвід роботи відсутній</h3>
                    <p className={`text-[15px] mt-2 leading-relaxed font-light ${theme === 'dark' ? 'text-[#fce4ec]/80' : 'text-[#4a0414]/80'}`}>
                        На даний момент я шукаю свою першу роботу, тому активно розвиваю навички через навчання.
                    </p>
                </div>
                <div className={`pt-4 p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#14080e]/60 border-[#880e4f]/50' : 'bg-[#fdf5f6]/80 border-[#f8bbd0]/50'}`}>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Курси з UI/UX та дизайну</h4>
                    <ul className={`space-y-2.5 text-[15px] font-light ${theme === 'dark' ? 'text-[#fce4ec]/90' : 'text-[#4a0414]/90'}`}>
                        <li className="flex items-center gap-2"><span className={`text-xs ${theme === 'dark' ? 'text-[#c2185b]' : 'text-[#f48fb1]'}`}>✦</span> Принципи зручних інтерфейсів</li>
                        <li className="flex items-center gap-2"><span className={`text-xs ${theme === 'dark' ? 'text-[#c2185b]' : 'text-[#f48fb1]'}`}>✦</span> Типографіка та колористика</li>
                        <li className="flex items-center gap-2"><span className={`text-xs ${theme === 'dark' ? 'text-[#c2185b]' : 'text-[#f48fb1]'}`}>✦</span> Адаптивні вебмакети</li>
                        <li className="flex items-center gap-2"><span className={`text-xs ${theme === 'dark' ? 'text-[#c2185b]' : 'text-[#f48fb1]'}`}>✦</span> Сучасні візуальні тренди</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Experience;