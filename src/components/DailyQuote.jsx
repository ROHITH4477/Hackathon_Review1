import React, { useState, useEffect } from 'react';

const DailyQuote = () => {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchQuote = async () => {
            try {
                setLoading(true);
                // Using dummyjson.com as a reliable free API for quotes
                const response = await fetch('https://dummyjson.com/quotes/random');

                if (!response.ok) {
                    throw new Error('Failed to fetch quote');
                }

                const data = await response.json();
                setQuote(data);
            } catch (err) {
                setError(err.message);
                // Fallback quote in case API fails
                setQuote({
                    quote: "The only way to do great work is to love what you do.",
                    author: "Steve Jobs"
                });
            } finally {
                setLoading(false);
            }
        };

        fetchQuote();
    }, []);

    return (
        <div className="glass-panel p-6 rounded-2xl mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-yellow-100 rounded-full opacity-50 blur-xl"></div>

            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center relative z-10">
                <span className="bg-yellow-100 p-2 rounded-lg mr-3 text-xl">✨</span>
                Daily Inspiration
            </h3>

            <div className="relative z-10 min-h-[80px] flex items-center justify-center">
                {loading ? (
                    <div className="flex space-x-2 animate-pulse">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animation-delay-200"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animation-delay-400"></div>
                    </div>
                ) : (
                    <div className="text-center">
                        <p className="text-xl font-medium text-gray-800 italic mb-3">
                            "{quote?.quote}"
                        </p>
                        <p className="text-sm text-purple-600 font-bold uppercase tracking-wide">
                            — {quote?.author}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DailyQuote;
