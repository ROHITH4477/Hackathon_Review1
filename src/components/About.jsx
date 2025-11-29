import React from 'react';

const About = () => {
    return (
        <div className="fade-in max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6">
                    About WellnessHub
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Empowering students with a holistic approach to physical and mental well-being.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                        🎯
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                    <p className="text-gray-600 leading-relaxed">
                        To provide a comprehensive, accessible, and engaging platform that addresses the unique health challenges faced by university students. We believe in a proactive approach to wellness, combining physical fitness tracking, mental health support, and community engagement.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                        💡
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">The Vision</h2>
                    <p className="text-gray-600 leading-relaxed">
                        A campus community where every student has the tools and support they need to thrive. We envision a future where mental health stigma is eliminated, and healthy living is seamlessly integrated into student life through technology and innovation.
                    </p>
                </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

                <div className="relative z-10 p-12 text-center">
                    <h2 className="text-3xl font-bold mb-12">Meet the Creators</h2>
                    <p className="text-indigo-100 mb-12 text-lg">
                        Proudly developed by students from <span className="font-bold text-white">KL University</span>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="group">
                            <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 border-2 border-white/30">
                                👨‍💻
                            </div>
                            <h3 className="text-xl font-bold mb-1">Rohith Kumar</h3>
                            <p className="text-indigo-200 text-sm">Lead Developer</p>
                        </div>

                        <div className="group">
                            <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 border-2 border-white/30">
                                🎨
                            </div>
                            <h3 className="text-xl font-bold mb-1">Subash Chandrabose</h3>
                            <p className="text-indigo-200 text-sm">UI/UX Designer</p>
                        </div>

                        <div className="group">
                            <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 border-2 border-white/30">
                                🚀
                            </div>
                            <h3 className="text-xl font-bold mb-1">Sriram</h3>
                            <p className="text-indigo-200 text-sm">Backend Architect</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
