import React from 'react';

function Skills({ theme }) {
    const skills = ["Figma", "Adobe Photoshop", "Canva", "Digital-малювання", "Ілюстрація", "Прототипування", "Колористика"];
    return (
        <section className="py-6">
            <h2 className={`text-sm font-bold tracking-[0.2em] mb-6 uppercase text-center ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Навички</h2>
            <div className="flex flex-wrap justify-center gap-3">
                {skills.map(skill => (
                    <span 
                        key={skill} 
                        // Прибрано анімацію збільшення та підстрибування
                        className={`px-6 py-2.5 text-[13px] font-medium rounded-full border transition-colors duration-300 cursor-default ${
                            theme === 'dark' 
                            ? 'bg-[#26111a] text-[#fce4ec] border-[#880e4f] shadow-[0_2px_10px_rgba(194,24,91,0.3)] hover:bg-[#880e4f] hover:text-[#fff]' 
                            : 'bg-white text-[#4a0414] border-[#f8bbd0] shadow-[0_2px_10px_rgba(244,143,177,0.2)] hover:bg-[#fdf5f6] hover:border-[#f48fb1]'
                        }`}
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </section>
    );
}

export default Skills;