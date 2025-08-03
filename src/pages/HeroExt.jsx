import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroExt = () => {
    const [roommates, setRoommates] = useState([]);
    const [displayCount, setDisplayCount] = useState(6);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/roommates`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setRoommates(data);
            })
            .catch(error => {
                console.error('Error fetching roommates:', error);
            });
    }, []);

    const handleSeeMore = () => {
        navigate('/lists');
    };


    const displayedRoommates = roommates.slice(0, displayCount);

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold text-blue-700 text-center mb-4">Available Roommates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedRoommates.map(roommate => (
                    <div key={roommate._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="h-48 overflow-hidden">
                            <img
                                src={roommate.photoURL || "https://via.placeholder.com/400x250?text=No+Image"}
                                alt={roommate.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="p-4">
                            <h3 className="text-lg font-medium text-gray-800">{roommate.title}</h3>

                            {roommate.location && (
                                <p className="text-sm text-gray-600 mt-1">{roommate.location}</p>
                            )}

                            <p className="text-blue-500 font-medium mt-2">${roommate.rentAmount}/month</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center">
                <button
                    onClick={handleSeeMore}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-md transition-colors duration-300"
                >
                    See More
                </button>
            </div>
        </div>
    );
};

export default HeroExt;