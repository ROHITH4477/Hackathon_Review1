import React, { useState, useEffect } from 'react';
import { initialResources, initialPrograms, mockMetrics } from '../utils/mockData';

const AdminDashboard = () => {
    const [resources, setResources] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [metrics, setMetrics] = useState(mockMetrics);
    const [activeTab, setActiveTab] = useState('metrics');

    useEffect(() => {
        // Load data from localStorage or use initial mock data
        const storedResources = JSON.parse(localStorage.getItem('wellnessResources'));
        if (storedResources) {
            setResources(storedResources);
        } else {
            setResources(initialResources);
            localStorage.setItem('wellnessResources', JSON.stringify(initialResources));
        }

        const storedPrograms = JSON.parse(localStorage.getItem('wellnessPrograms'));
        if (storedPrograms) {
            setPrograms(storedPrograms);
        } else {
            setPrograms(initialPrograms);
            localStorage.setItem('wellnessPrograms', JSON.stringify(initialPrograms));
        }
    }, []);

    const handleDeleteResource = (id) => {
        const updatedResources = resources.filter(r => r.id !== id);
        setResources(updatedResources);
        localStorage.setItem('wellnessResources', JSON.stringify(updatedResources));
    };

    const handleDeleteProgram = (id) => {
        const updatedPrograms = programs.filter(p => p.id !== id);
        setPrograms(updatedPrograms);
        localStorage.setItem('wellnessPrograms', JSON.stringify(updatedPrograms));
    };

    const [newResource, setNewResource] = useState({ title: '', category: 'Mental Health', type: 'Article', author: '', source: '', content: '' });

    const handleAddResource = (e) => {
        e.preventDefault();
        const resource = { ...newResource, id: Date.now() };
        const updatedResources = [...resources, resource];
        setResources(updatedResources);
        localStorage.setItem('wellnessResources', JSON.stringify(updatedResources));
        setNewResource({ title: '', category: 'Mental Health', type: 'Article', author: '', source: '', content: '' });
        alert('Resource added successfully!');
    };

    const [newProgram, setNewProgram] = useState({ title: '', duration: '4 Weeks', description: '', participants: 0 });

    const handleAddProgram = (e) => {
        e.preventDefault();
        const program = { ...newProgram, id: Date.now() };
        const updatedPrograms = [...programs, program];
        setPrograms(updatedPrograms);
        localStorage.setItem('wellnessPrograms', JSON.stringify(updatedPrograms));
        setNewProgram({ title: '', duration: '4 Weeks', description: '', participants: 0 });
        alert('Program added successfully!');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                    Administrator Access
                </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 mb-8 border-b border-gray-200 pb-4 overflow-x-auto">
                {['metrics', 'resources', 'programs'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${activeTab === tab
                            ? 'bg-purple-600 text-white shadow-lg transform -translate-y-0.5'
                            : 'text-gray-600 hover:bg-white hover:shadow-sm'
                            }`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="glass-panel rounded-2xl p-8 min-h-[400px]">
                {activeTab === 'metrics' && (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Platform Usage Overview</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg transform hover:-translate-y-1 transition-transform">
                                <p className="text-blue-100 text-sm uppercase tracking-wide font-semibold">Active Users</p>
                                <p className="text-5xl font-bold mt-2">{metrics.activeUsers}</p>
                                <div className="mt-4 text-blue-100 text-sm">↑ 12% from last week</div>
                            </div>
                            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-2xl text-white shadow-lg transform hover:-translate-y-1 transition-transform">
                                <p className="text-emerald-100 text-sm uppercase tracking-wide font-semibold">Resources Accessed</p>
                                <p className="text-5xl font-bold mt-2">{metrics.resourcesAccessed}</p>
                                <div className="mt-4 text-emerald-100 text-sm">↑ 8% from last week</div>
                            </div>
                            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg transform hover:-translate-y-1 transition-transform">
                                <p className="text-purple-100 text-sm uppercase tracking-wide font-semibold">Program Enrollments</p>
                                <p className="text-5xl font-bold mt-2">{metrics.programEnrollments}</p>
                                <div className="mt-4 text-purple-100 text-sm">↑ 24% from last week</div>
                            </div>
                        </div>

                        {/* Search Stats Section */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-6">Top Search Topics</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {Object.entries(JSON.parse(localStorage.getItem('wellnessSearchStats') || '{}')).map(([topic, count]) => (
                                    <div key={topic} className="bg-gray-50 rounded-lg p-4 text-center">
                                        <p className="text-sm text-gray-500 uppercase font-semibold">{topic}</p>
                                        <p className="text-2xl font-bold text-purple-600">{count}</p>
                                    </div>
                                ))}
                                {Object.keys(JSON.parse(localStorage.getItem('wellnessSearchStats') || '{}')).length === 0 && (
                                    <p className="text-gray-500 col-span-4 text-center py-4">No search data available yet.</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-6">Weekly Visits Trend</h3>
                            <div className="h-48 flex items-end justify-between space-x-4 px-4">
                                {metrics.dailyVisits.map((count, index) => (
                                    <div key={index} className="w-full flex flex-col items-center group">
                                        <div
                                            className="w-full bg-indigo-100 rounded-t-lg relative transition-all duration-500 hover:bg-indigo-500"
                                            style={{ height: `${(count / 250) * 100}%` }}
                                        >
                                            <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded shadow-lg transition-opacity">
                                                {count} visits
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-4 text-xs font-medium text-gray-500 px-4 uppercase tracking-wider">
                                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'resources' && (
                    <div>
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-800">Manage Resources</h2>
                        </div>

                        {/* Add Resource Form */}
                        <form onSubmit={handleAddResource} className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                <span className="bg-green-100 text-green-600 p-2 rounded-lg mr-3">➕</span>
                                Add New Resource
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                    <input
                                        type="text"
                                        placeholder="Resource Title"
                                        required
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newResource.title}
                                        onChange={e => setNewResource({ ...newResource, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newResource.category}
                                        onChange={e => setNewResource({ ...newResource, category: e.target.value })}
                                    >
                                        <option>Mental Health</option>
                                        <option>Physical Health</option>
                                        <option>Nutrition</option>
                                        <option>Support</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Author / Organization</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. WHO, NIMHANS"
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newResource.author}
                                        onChange={e => setNewResource({ ...newResource, author: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Source URL (Optional)</label>
                                    <input
                                        type="url"
                                        placeholder="https://..."
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newResource.source}
                                        onChange={e => setNewResource({ ...newResource, source: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description / Content</label>
                                <textarea
                                    placeholder="Enter resource details..."
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    rows="3"
                                    value={newResource.content}
                                    onChange={e => setNewResource({ ...newResource, content: e.target.value })}
                                ></textarea>
                            </div>
                            <button type="submit" className="bg-gray-900 text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium shadow-lg shadow-gray-200">
                                Add Resource
                            </button>
                        </form>

                        <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {resources.map((resource) => (
                                        <tr key={resource.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{resource.title}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${resource.category === 'Mental Health' ? 'bg-purple-100 text-purple-800' :
                                                    resource.category === 'Physical Health' ? 'bg-blue-100 text-blue-800' :
                                                        resource.category === 'Nutrition' ? 'bg-green-100 text-green-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {resource.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">{resource.type}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button
                                                    onClick={() => handleDeleteResource(resource.id)}
                                                    className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'programs' && (
                    <div>
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-800">Manage Wellness Programs</h2>
                        </div>

                        {/* Add Program Form */}
                        <form onSubmit={handleAddProgram} className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                <span className="bg-purple-100 text-purple-600 p-2 rounded-lg mr-3">➕</span>
                                Add New Program
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Program Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Yoga for Beginners"
                                        required
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newProgram.title}
                                        onChange={e => setNewProgram({ ...newProgram, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                                    <select
                                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        value={newProgram.duration}
                                        onChange={e => setNewProgram({ ...newProgram, duration: e.target.value })}
                                    >
                                        <option>2 Weeks</option>
                                        <option>4 Weeks</option>
                                        <option>6 Weeks</option>
                                        <option>8 Weeks</option>
                                        <option>12 Weeks</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    placeholder="Describe the program goals and activities..."
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    rows="3"
                                    value={newProgram.description}
                                    onChange={e => setNewProgram({ ...newProgram, description: e.target.value })}
                                ></textarea>
                            </div>
                            <button type="submit" className="bg-gray-900 text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium shadow-lg shadow-gray-200">
                                Create Program
                            </button>
                        </form>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {programs.map((program) => (
                                <div key={program.id} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 group">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{program.title}</h3>
                                        <span className="bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">{program.duration}</span>
                                    </div>
                                    <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                        <span className="flex items-center text-sm font-medium text-gray-500">
                                            <span className="mr-2 text-lg">👥</span> {program.participants} Enrolled
                                        </span>
                                        <button
                                            onClick={() => handleDeleteProgram(program.id)}
                                            className="text-red-600 hover:text-red-800 text-sm font-medium hover:underline"
                                        >
                                            End Program
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
