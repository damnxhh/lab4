import React from 'react';

function Header({ toggleTheme, theme }) {
    return (
        <header className={`mb-8 border-b pb-8 relative transition-colors duration-300 ${theme === 'dark' ? 'border-[#880e4f]' : 'border-[#f8bbd0]'}`}>
            <button 
                onClick={toggleTheme} 
                className={`absolute top-0 right-0 p-2 transition-colors duration-300 rounded-full ${theme === 'dark' ? 'text-[#f48fb1] hover:text-[#fce4ec] hover:bg-[#26111a]' : 'text-[#c2185b] hover:text-[#4a0414] hover:bg-white'}`}
            >
                {theme === 'light' ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                        <line x1="1" y1="12" x2="3" y2="12"></line>
                        <line x1="21" y1="12" x2="23" y2="12"></line>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                )}
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-6">
                <div>
                    <h1 className={`text-5xl md:text-6xl font-light tracking-tight leading-tight bg-gradient-to-r bg-clip-text text-transparent ${theme === 'dark' ? 'from-[#f48fb1] to-[#fce4ec]' : 'from-[#c2185b] to-[#880e4f]'}`}>
                        Наталія<br/>Самарська<br/>Ігорівна
                    </h1>
                </div>
                <div className={`text-left md:text-right text-[15px] space-y-3 font-light ${theme === 'dark' ? 'text-[#fce4ec]/90' : 'text-[#4a0414]/90'}`}>
                    
                    <p className={`flex items-center md:justify-end gap-2.5 group transition-colors duration-300 cursor-default ${theme === 'dark' ? 'hover:text-[#fce4ec]' : 'hover:text-[#4a0414]'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 transition-colors ${theme === 'dark' ? 'text-[#f48fb1] group-hover:text-[#fce4ec]' : 'text-[#c2185b] group-hover:text-[#880e4f]'}`}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        Львів, Україна
                    </p>

                    <p className={`flex items-center md:justify-end gap-2.5 group transition-colors duration-300 ${theme === 'dark' ? 'hover:text-[#fce4ec]' : 'hover:text-[#4a0414]'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 transition-colors ${theme === 'dark' ? 'text-[#f48fb1] group-hover:text-[#fce4ec]' : 'text-[#c2185b] group-hover:text-[#880e4f]'}`}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                        </svg>
                        +380 (00) 000-00-00
                    </p>

                    <p className={`flex items-center md:justify-end gap-2.5 group transition-colors duration-300 ${theme === 'dark' ? 'hover:text-[#fce4ec]' : 'hover:text-[#4a0414]'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 transition-colors ${theme === 'dark' ? 'text-[#f48fb1] group-hover:text-[#fce4ec]' : 'text-[#c2185b] group-hover:text-[#880e4f]'}`}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                        n.samarska@gmail.com
                    </p>

                </div>
            </div>
        </header>
    );
}
export default Header;