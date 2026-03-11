import React, { useState, useEffect } from 'react';

const Reviews = ({ theme }) => {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/17/comments')
            .then(res => res.json())
            .then(data => setComments(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <section className="h-full">
            <h2 className={`text-sm font-bold tracking-[0.2em] mb-6 uppercase text-center ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>Відгуки роботодавців</h2>
            
            <div className="flex flex-col gap-5">
                {comments.map(comment => (
                    <div 
                        key={comment.id} 
                        // Прибрано анімацію підстрибування, залишено лише зміну кольору/тіні
                        className={`p-5 backdrop-blur-xl rounded-2xl border transition-colors duration-300 ${
                            theme === 'dark' 
                            ? 'bg-[#26111a]/80 border-[#880e4f] shadow-[0_4px_15px_rgba(194,24,91,0.3)] hover:border-[#c2185b]' 
                            : 'bg-white/60 border-[#f8bbd0] shadow-[0_4px_15px_rgba(244,143,177,0.2)] hover:border-[#f48fb1]'
                        }`}
                    >
                        <div className={`mb-3 pb-3 border-b ${theme === 'dark' ? 'border-[#880e4f]/50' : 'border-[#f8bbd0]/50'}`}>
                            <strong className={`block text-[15px] mb-1 leading-tight ${theme === 'dark' ? 'text-[#f48fb1]' : 'text-[#c2185b]'}`}>
                                {comment.name}
                            </strong>
                            <span className={`text-[12px] block truncate ${theme === 'dark' ? 'text-[#fce4ec]/70' : 'text-[#4a0414]/70'}`} title={comment.email}>
                                {comment.email}
                            </span>
                        </div>
                        <div className={`text-[13px] leading-relaxed font-light ${theme === 'dark' ? 'text-[#fce4ec]/90' : 'text-[#4a0414]/90'}`}>
                            {comment.body}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;