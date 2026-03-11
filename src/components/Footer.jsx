import React, { useState, useEffect } from 'react';

function Footer({ theme }) {
    const [sysInfo, setSysInfo] = useState({ os: '', browser: '' });

    useEffect(() => {
        const currentInfo = { 
            os: navigator.platform, 
            browser: navigator.userAgent 
        };
        localStorage.setItem('reactSysInfo', JSON.stringify(currentInfo)); 
        
        const stored = JSON.parse(localStorage.getItem('reactSysInfo'));
        if (stored) {
            setSysInfo({ os: stored.os, browser: stored.browser });
        }
    }, []);

    return (
        <footer className={`mt-12 border-t pt-8 pb-8 text-center flex flex-col items-center justify-center gap-4 ${theme === 'dark' ? 'border-[#880e4f]' : 'border-[#f8bbd0]'}`}>
            <div className={`text-[11px] tracking-[0.4em] uppercase font-medium ${theme === 'dark' ? 'text-[#f48fb1]/80' : 'text-[#c2185b]/80'}`}>
                • 2026 •
            </div>
            
            <div className={`text-xs font-mono tracking-tight text-center max-w-2xl px-4 ${theme === 'dark' ? 'text-[#fce4ec]/70' : 'text-[#4a0414]/70'}`}>
                <div className="mb-1">
                    <span className={`font-semibold pr-1 ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>ОС:</span> {sysInfo.os}
                </div>
                <div>
                    <span className={`font-semibold pr-1 ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Браузер:</span> {sysInfo.browser}
                </div>
            </div>
        </footer>
    );
}
export default Footer;