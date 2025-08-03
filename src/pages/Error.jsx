import React from 'react';
import { Link, useRouteError } from 'react-router-dom';

const Error = () => {
    // Get error details if available through react-router
    const error = useRouteError();
    const errorStatus = error?.status || '404';
    const errorMessage = error?.statusText || 'Page not found';

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center px-4">
            <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="text-center">
                        {/* Error Number */}
                        <h1 className="text-9xl font-bold text-blue-600">{errorStatus}</h1>

                        {/* Error Circle Animation */}
                        <div className="relative">
                            <div className="absolute -top-[70px] left-1/2 transform -translate-x-1/2">
                                <div className="h-24 w-24 rounded-full bg-red-100 animate-pulse flex items-center justify-center">
                                    <svg className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        <h2 className="mt-16 text-2xl font-bold text-gray-800">Oops! {errorMessage}</h2>
                        <p className="mt-4 text-gray-600">
                            We can't seem to find the page you're looking for. It might have been
                            moved, deleted, or never existed in the first place.
                        </p>

                        {/* Navigation Options */}
                        <div className="mt-8 space-y-4">
                            <Link
                                to="/"
                                className="block w-full px-5 py-3 text-center font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-200"
                            >
                                Go Back Home
                            </Link>

                            <Link
                                to="/lists"
                                className="block w-full px-5 py-3 text-center font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all duration-200"
                            >
                                Browse Roommate Listings
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Decorative Pattern */}
                <div className="h-20 bg-blue-600">
                    <svg className="w-full h-full text-white opacity-10" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0,0 L100,0 L100,100 L0,100 Z" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default Error;