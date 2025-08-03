import React from 'react';
import { FaSearch, FaUserFriends, FaHome, FaClipboardCheck } from 'react-icons/fa';

const Extra = () => {
    return (
        <div className="container mx-auto py-12 px-4">
            {/* Tips Section */}
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Tips for Finding the Right Roommate</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {/* Tip 1 */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-center mb-4">
                        <FaSearch className="text-4xl text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Define Your Preferences</h3>
                    <p className="text-blue-400">
                        Consider your lifestyle, budget, and location preferences.
                    </p>
                </div>

                {/* Tip 2 */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-center mb-4">
                        <FaUserFriends className="text-4xl text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Meet Potential Roommates</h3>
                    <p className="text-blue-400">
                        Schedule meetings to discuss compatibility and shared interests.
                    </p>
                </div>

                {/* Tip 3 */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-center mb-4">
                        <FaHome className="text-4xl text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Visit the Living Space</h3>
                    <p className="text-blue-400">
                        Inspect the living space to ensure it meets your needs and standards.
                    </p>
                </div>

                {/* Tip 4 */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-center mb-4">
                        <FaClipboardCheck className="text-4xl text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Establish Clear Expectations</h3>
                    <p className="text-blue-400">
                        Outline rules and responsibilities to avoid conflicts and ensure a harmonious living environment.
                    </p>
                </div>
            </div>

            {/* Popular Locations Section */}
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Popular Locations</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Location 1 */}
                <div>
                    <div className="h-48 rounded-lg overflow-hidden mb-3">
                        <img
                            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
                            alt="Downtown cityscape"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Downtown</h3>
                    <p className="text-blue-400">
                        Vibrant city center with nightlife and cultural attractions.
                    </p>
                </div>

                {/* Location 2 */}
                <div>
                    <div className="h-48 rounded-lg overflow-hidden mb-3">
                        <img
                            src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
                            alt="University campus"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">University District</h3>
                    <p className="text-blue-400">
                        Close to universities, with a student-friendly atmosphere.
                    </p>
                </div>

                {/* Location 3 */}
                <div>
                    <div className="h-48 rounded-lg overflow-hidden mb-3">
                        <img
                            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
                            alt="Uptown area"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Uptown</h3>
                    <p className="text-blue-400">
                        Upscale neighborhood with trendy shops and restaurants.
                    </p>
                </div>

                {/* Location 4 */}
                <div>
                    <div className="h-48 rounded-lg overflow-hidden mb-3">
                        <img
                            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
                            alt="Westside area"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">Westside</h3>
                    <p className="text-blue-400">
                        Residential area with parks and family-friendly amenities.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Extra;