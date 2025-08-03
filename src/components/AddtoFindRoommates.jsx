import React, { useState } from "react";
import { useAuth } from "../components/Context/Authprovider";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

const AddtoFindRoommates = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [location, setLocation] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [roomType, setRoomType] = useState("Single");
  const [description, setDescription] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);

  const [preferences, setPreferences] = useState({
    pets: false,
    smoking: false,
    nightOwl: false,
    earlyRiser: false,
    students: false,
    professionals: false,
    quiet: false,
    social: false,
  });

  const handlePreferenceChange = (e) => {
    setPreferences({
      ...preferences,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate the form
    if (!title || !location || !rentAmount || !description || !contactInfo) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading("Adding your listing...");

    const listingData = {
      title,
      photoURL,
      location,
      rentAmount: parseInt(rentAmount),
      roomType,
      description,
      contactInfo,
      isAvailable,
      preferences,
      userEmail: user.email,
      userName: user.displayName,
      createdAt: new Date().toISOString(),
    };

    fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/roommates`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(listingData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.dismiss(loadingToast);

        if (data.insertedId) {
          Swal.fire({
            title: "Success!",
            text: "Roommate Listing Added Successfully",
            icon: "success",
            confirmButtonText: "Great!",
          });
          setTitle("");
          setPhotoURL("");
          setLocation("");
          setRentAmount("");
          setRoomType("Single");
          setDescription("");
          setContactInfo("");
          setIsAvailable(true);
          setPreferences({
            pets: false,
            smoking: false,
            nightOwl: false,
            earlyRiser: false,
            students: false,
            professionals: false,
            quiet: false,
            social: false,
          });
        } else {
          toast.error("Failed to add listing. Please try again.");
        }
      })
      .catch((error) => {
        toast.dismiss(loadingToast);
        toast.error(`Error: ${error.message}`);
        console.error("Error adding listing:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Toaster position="top-center" />

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-2xl font-bold text-center mb-2 text-black">
          Add Roommate Listing
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Share your roommate preferences and find your perfect match!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Details Section */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-blue-800">
              Basic Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Title */}
              <div className="col-span-full">
                <label className="block text-gray-700 font-medium mb-2">
                  Listing Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Looking for a roommate in NYC"
                  className="w-full px-4 py-2 border text-black border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="col-span-full">
                <label className="block text-gray-700 font-medium mb-2">
                  Photo URL *
                </label>
                <input
                  type="text"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="Enter image URL for your listing"
                  className="w-full px-4 py-2 border text-black border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Neighborhood, etc."
                  className="w-full px-4 py-2 border text-black rounded-lg border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Rent Amount */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Monthly Rent Amount ($) *
                </label>
                <input
                  type="number"
                  value={rentAmount}
                  onChange={(e) => setRentAmount(e.target.value)}
                  placeholder="800"
                  min="0"
                  className="w-full px-4 py-2 text-black border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Room Type *
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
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

              {/* Availability */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Availability
                </label>
                <select
                  value={isAvailable.toString()}
                  onChange={(e) => setIsAvailable(e.target.value === "true")}
                  className="w-full px-4 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="true">Available Now</option>
                  <option value="false">Not Available</option>
                </select>
              </div>
            </div>
          </div>

          {/* Lifestyle Preferences Section */}
          <div className="bg-purple-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-purple-800">
              Lifestyle Preferences
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="pets"
                  name="pets"
                  checked={preferences.pets}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 text-black rounded border-gray-700 focus:ring-blue-500"
                />
                <label htmlFor="pets" className="ml-2 text-gray-700">
                  Pet Friendly
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="smoking"
                  name="smoking"
                  checked={preferences.smoking}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="smoking" className="ml-2 text-gray-700">
                  Smoking Allowed
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="nightOwl"
                  name="nightOwl"
                  checked={preferences.nightOwl}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="nightOwl" className="ml-2 text-gray-700">
                  Night Owl
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="earlyRiser"
                  name="earlyRiser"
                  checked={preferences.earlyRiser}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="earlyRiser" className="ml-2 text-gray-700">
                  Early Riser
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="students"
                  name="students"
                  checked={preferences.students}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="students" className="ml-2 text-gray-700">
                  Student Friendly
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="professionals"
                  name="professionals"
                  checked={preferences.professionals}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="professionals" className="ml-2 text-gray-700">
                  Professionals
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="quiet"
                  name="quiet"
                  checked={preferences.quiet}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="quiet" className="ml-2 text-gray-700">
                  Quiet Living
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="social"
                  name="social"
                  checked={preferences.social}
                  onChange={handlePreferenceChange}
                  className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="social" className="ml-2 text-gray-700">
                  Social/Outgoing
                </label>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-green-800">
              Description & Contact
            </h2>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                placeholder="Describe your place and what kind of roommate you're looking for..."
                className="w-full px-4 py-2 border text-black rounded-lg border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>

            {/* Contact Info */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Contact Info *
              </label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Phone number or preferred contact method"
                className="w-full px-4 py-2 border rounded-lg border-gray-700 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* User Info Section (Read Only) */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              User Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  value={user?.email}
                  className="w-full px-4 py-2 text-black bg-gray-100 border rounded-lg"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={user?.displayName || ""}
                  className="w-full px-4 text-black py-2 bg-gray-100 border rounded-lg"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transform transition duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? "Adding Listing..." : "Add Listing"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddtoFindRoommates;
