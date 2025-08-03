import React, { useState, useEffect } from "react";
import { useAuth } from "../components/Context/Authprovider";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const MyList = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.email) {
      fetchMyListings();
    }
  }, [user]);

  const fetchMyListings = () => {
    setLoading(true);

    fetch(
      `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/post/${
        user.email
      }`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch listings");
        }
        return res.json();
      })
      .then((data) => {
        setListings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching listings:", err);
        toast.error("Failed to load your listings");
        setLoading(false);
      });
  };
  const handleDelete = (id) => {
    const proceed = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (proceed) {
      fetch(
        `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/details/${id}`,
        {
          method: "DELETE",
        }
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.deletedCount > 0) {
            toast.success("Listing deleted successfully");
            setListings(listings.filter((listing) => listing._id !== id));
          } else {
            toast.error("No listing was deleted");
          }
        })
        .catch((err) => {
          console.error("Error deleting listing:", err);
          toast.error("Failed to delete listing");
        });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Toaster position="top-center" />

      <h1 className="text-3xl text-black font-bold text-center mb-8">
        My Roommate Listings
      </h1>

      {loading ? (
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-6">
            You don't have any roommate listings yet.
          </p>
          <Link
            to="/findroommates"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
          >
            Add a Listing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <div
              key={listing._id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              {listing.photoURL && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={listing.photoURL}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-4">
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {listing.title}
                  </h2>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      listing.isAvailable
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {listing.isAvailable ? "Available" : "Not Available"}
                  </span>
                </div>

                <p className="text-gray-600 mb-2">{listing.location}</p>
                <p className="text-gray-800 font-bold mb-3">
                  ${listing.rentAmount}/month
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {listing.preferences &&
                    Object.entries(listing.preferences).map(
                      ([key, value]) =>
                        value && (
                          <span
                            key={key}
                            className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full"
                          >
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                        )
                    )}
                </div>

                <div className="flex justify-between mt-4 pt-4 border-t border-gray-200">
                  <Link
                    to={`/details/${listing._id}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Update
                  </Link>

                  <button
                    onClick={() => handleDelete(listing._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyList;
