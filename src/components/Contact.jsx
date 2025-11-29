import React from 'react';

const Contact = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12 fade-in">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    We're here to support your wellness journey. Reach out to us for any queries, feedback, or assistance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Contact Information Card */}
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-100 rounded-full opacity-50 blur-xl group-hover:scale-150 transition-transform duration-500"></div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="bg-purple-100 p-2 rounded-lg mr-3 text-2xl">📍</span>
                        Visit Us
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-1">Headquarters</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                FEDF Wellness Initiative<br />
                                KL University, Green Fields,<br />
                                Vaddeswaram, Vijayawada,<br />
                                Andhra Pradesh 522502
                            </p>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-purple-600 uppercase tracking-wider mb-1">Operating Hours</h3>
                            <p className="text-gray-600">
                                Mon - Fri: 9:00 AM - 6:00 PM<br />
                                Sat: 9:00 AM - 1:00 PM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Contact Channels Card */}
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 blur-xl group-hover:scale-150 transition-transform duration-500"></div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="bg-blue-100 p-2 rounded-lg mr-3 text-2xl">📞</span>
                        Contact Channels
                    </h2>

                    <div className="space-y-6">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-blue-50 p-3 rounded-lg text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Phone Support</h3>
                                <p className="text-gray-600">+91 98765 43210</p>
                                <p className="text-xs text-gray-400 mt-1">Available 24/7 for emergencies</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-pink-50 p-3 rounded-lg text-pink-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Email Us</h3>
                                <p className="text-gray-600">wellness@fedf.com</p>
                                <p className="text-xs text-gray-400 mt-1">Response within 24 hours</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-green-50 p-3 rounded-lg text-green-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-lg font-semibold text-gray-900">Website</h3>
                                <a href="#" className="text-purple-600 hover:text-purple-800 transition-colors">www.fedf-wellness.com</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="glass-panel p-4 rounded-2xl overflow-hidden shadow-lg border border-white/50">
                <div className="bg-gray-200 w-full h-64 rounded-xl flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
                    <div className="relative text-center text-white p-6">
                        <h3 className="text-2xl font-bold mb-2">Find us in Vijayawada</h3>
                        <p className="text-gray-100">Located in the heart of the KL University Campus</p>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=KL+University+Vijayawada"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-block bg-white text-gray-900 px-6 py-2 rounded-full text-sm font-bold hover:bg-purple-50 transition-colors shadow-lg"
                        >
                            View on Google Maps
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
