import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const AllList = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/roommates`)
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error('Error fetching posts:', err));
  }, []);

  return (
    <div className="p-8 text-black ">
      <h1 className="text-3xl font-bold mb-6">Browse Roommate Listings</h1>
      <table className="min-w-full border rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 text-left">Title</th>
            <th className="py-2 px-4 text-left">Location</th>
            <th className="py-2 px-4 text-left">Rent</th>
            <th className="py-2 px-4 text-left">Roommates</th>
            <th className="py-2 px-4 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post._id} className="border-t hover:bg-gray-50">
              <td className="py-2 px-4">{post.title}</td>
              <td className="py-2 px-4">{post.location}</td>
              <td className="py-2 px-4">{post.rentAmount} BDT</td>
              <td className="py-2 px-4">{post.userName}</td>
              <td className="py-2 px-4">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  onClick={() => navigate(`/details/${post._id}`)}
                >
                  See More
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllList ;
