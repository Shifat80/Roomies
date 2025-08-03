import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(
      `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/details/${id}`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Server returned ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        setPost(data);
        setUpdatedData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching post:", err);
        toast.error(`Failed to load listing: ${err.message}`);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("preferences.")) {
      const prefName = name.split(".")[1];
      setUpdatedData({
        ...updatedData,
        preferences: {
          ...updatedData.preferences,
          [prefName]: e.target.checked,
        },
      });
    } else if (name === "rentAmount") {
      setUpdatedData({ ...updatedData, [name]: parseInt(value) });
    } else if (name === "isAvailable") {
      setUpdatedData({ ...updatedData, [name]: value === "true" });
    } else {
      setUpdatedData({ ...updatedData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUpdating(true);

    fetch(
      `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/details/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      }
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Server returned ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((result) => {
        if (result.modifiedCount > 0) {
          Swal.fire({
            title: "Success!",
            text: "Listing updated successfully",
            icon: "success",
            confirmButtonText: "OK",
          });
          setPost(updatedData);
          setEditMode(false);
        } else {
          toast.error("No changes were made");
        }
      })
      .catch((err) => {
        console.error("Error updating listing:", err);
        toast.error(`Update failed: ${err.message}`);
      })
      .finally(() => {
        setUpdating(false);
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-8 bg-white shadow-md rounded-lg">
        <p className="text-xl text-center text-gray-700">Listing not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 my-8">
      <Toaster position="top-center" />

      {/* View/Edit Toggle */}
      <div className="flex justify-end mb-4">
        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Edit Listing
          </button>
        ) : (
          <button
            onClick={() => setEditMode(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </div>

      {editMode ? (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-md p-6 space-y-6"
        >
          <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Edit Listing
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full bg-blue-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">
                Basic Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={updatedData.title || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Photo URL
                  </label>
                  <input
                    type="text"
                    name="photoURL"
                    value={updatedData.photoURL || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={updatedData.location || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Rent Amount ($)
                    </label>
                    <input
                      type="number"
                      name="rentAmount"
                      value={updatedData.rentAmount || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Room Type
                    </label>
                    <select
                      name="roomType"
                      value={updatedData.roomType || "Single"}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Single">Single Room</option>
                      <option value="Shared">Shared Room</option>
                      <option value="Master">Master Bedroom</option>
                      <option value="Studio">Studio Apartment</option>
                      <option value="1BR">1-Bedroom Apartment</option>
                      <option value="2BR">2-Bedroom Apartment</option>
                      <option value="3BR+">3+ Bedroom House/Apt</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Availability
                    </label>
                    <select
                      name="isAvailable"
                      value={updatedData.isAvailable?.toString() || "true"}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="true">Available Now</option>
                      <option value="false">Not Available</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Posted By
                    </label>
                    <input
                      type="text"
                      name="userName"
                      value={updatedData.userName || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Contact Info
                    </label>
                    <input
                      type="text"
                      name="contactInfo"
                      value={updatedData.contactInfo || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            {updatedData.preferences && (
              <div className="col-span-full bg-purple-50 p-4 rounded-lg">
                <h2 className="text-xl font-semibold mb-4 text-purple-800">
                  Lifestyle Preferences
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.keys(updatedData.preferences).map((key) => (
                    <div key={key} className="flex items-center">
                      <input
                        type="checkbox"
                        id={key}
                        name={`preferences.${key}`}
                        checked={updatedData.preferences[key] || false}
                        onChange={handleChange}
                        className="h-5 w-5 text-blue-600 rounded"
                      />
                      <label
                        htmlFor={key}
                        className="ml-2 text-gray-700 capitalize"
                      >
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description Section */}
            <div className="col-span-full bg-green-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-4 text-green-800">
                Description
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={updatedData.description || ""}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={updating}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md disabled:opacity-50"
            >
              {updating ? "Updating..." : "Update Listing"}
            </button>
          </div>
        </form>
      ) : (
        // View Mode - No changes needed here as it's already styled correctly
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Image Section */}
          {post.photoURL && (
            <div className="h-64 overflow-hidden">
              <img
                src={post.photoURL}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {post.title}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  post.isAvailable
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {post.isAvailable ? "Available" : "Not Available"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  Basic Details
                </h2>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    <span className="font-medium">Location:</span>{" "}
                    {post.location}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Rent:</span> $
                    {post.rentAmount}/month
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Room Type:</span>{" "}
                    {post.roomType}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Posted By:</span>{" "}
                    {post.userName}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Contact:</span>{" "}
                    {post.contactInfo}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-purple-800 mb-3">
                  Lifestyle Preferences
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {post.preferences &&
                    Object.entries(post.preferences).map(
                      ([key, value]) =>
                        value && (
                          <div key={key} className="flex items-center">
                            <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
                            <span className="text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                          </div>
                        )
                    )}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-green-800 mb-3">
                Description
              </h2>
              <p className="text-gray-700 whitespace-pre-line">
                {post.description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Listed on {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Details;
