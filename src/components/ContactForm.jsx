import React, { useState, useEffect } from 'react';

const ContactForm = ({ theme }) => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 60000);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsOpen(false) }}>
            <div className={`p-8 rounded-3xl border shadow-2xl w-full max-w-md ${theme === 'dark' ? 'bg-[#14080e] border-[#880e4f]' : 'bg-[#fdf5f6] border-[#f8bbd0]'}`}>
                <h3 className={`text-2xl font-light mb-6 text-center ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Зворотній зв'язок</h3>
                <form action="https://formspree.io/f/xpqjjyjq" method="POST" className="space-y-4">
                    <input type="text" name="name" placeholder="Ваше ім'я" required className={`w-full p-3 rounded-xl border focus:outline-none transition-all ${theme === 'dark' ? 'bg-[#26111a] border-[#880e4f] text-[#fce4ec] focus:border-[#f48fb1] placeholder-[#fce4ec]/40' : 'bg-white border-[#f8bbd0] text-[#4a0414] focus:border-[#c2185b]'}`} />
                    <input type="email" name="email" placeholder="Email" required className={`w-full p-3 rounded-xl border focus:outline-none transition-all ${theme === 'dark' ? 'bg-[#26111a] border-[#880e4f] text-[#fce4ec] focus:border-[#f48fb1] placeholder-[#fce4ec]/40' : 'bg-white border-[#f8bbd0] text-[#4a0414] focus:border-[#c2185b]'}`} />
                    <input type="tel" name="phone" placeholder="Номер телефону" className={`w-full p-3 rounded-xl border focus:outline-none transition-all ${theme === 'dark' ? 'bg-[#26111a] border-[#880e4f] text-[#fce4ec] focus:border-[#f48fb1] placeholder-[#fce4ec]/40' : 'bg-white border-[#f8bbd0] text-[#4a0414] focus:border-[#c2185b]'}`} />
                    <textarea name="message" placeholder="Напишіть щось..." rows="4" required className={`w-full p-3 rounded-xl border focus:outline-none transition-all resize-none ${theme === 'dark' ? 'bg-[#26111a] border-[#880e4f] text-[#fce4ec] focus:border-[#f48fb1] placeholder-[#fce4ec]/40' : 'bg-white border-[#f8bbd0] text-[#4a0414] focus:border-[#c2185b]'}`}></textarea>
                    <div className="flex gap-3 pt-2">
                        <button type="submit" className={`flex-1 py-3 rounded-xl font-medium transition-colors ${theme === 'dark' ? 'bg-[#880e4f] text-[#fce4ec] border border-[#c2185b] hover:bg-[#c2185b]' : 'bg-[#c2185b] text-white hover:opacity-90'}`}>Відправити</button>
                        <button type="button" onClick={() => setIsOpen(false)} className={`flex-1 border py-3 rounded-xl font-medium transition-colors ${theme === 'dark' ? 'border-[#880e4f] text-[#f48fb1] hover:bg-[#26111a]' : 'border-[#c2185b] text-[#c2185b] hover:bg-black/5'}`}>Закрити</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactForm;