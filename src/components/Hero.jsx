import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <section className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center">
        {/* Text Content */}
        <div className="md:w-1/2 mt-10 md:mt-0 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="text-gray-800">Find Your </span>
            <span className="text-blue-500">Ideal</span><br />
            <span className="text-blue-500">Roommate</span>
          </h1>
          <p className="text-gray-600 mt-6 text-lg max-w-lg">
            Browse listings, connect over shared interests and lifestyles, and move in with peace of mind.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/lists"
              className="px-8 py-3 bg-blue-500 text-white font-medium rounded-full shadow hover:bg-blue-600 transition-colors"
            >
              Browse Listings
            </Link>
            <Link
              to="/findroommates"
              className="px-8 py-3 border-2 border-blue-500 text-blue-500 font-medium rounded-full hover:bg-blue-50 transition-colors"
            >
              Post a Request
            </Link>
          </div>
        </div>

        {/* Lottie Animation */}
        <div className="md:w-1/2 w-full flex justify-center">
          <DotLottieReact
            src="https://lottie.host/f82d67b1-7945-4a67-83c7-46e69cb61599/GUuNNiINdh.lottie"
            loop
            autoplay
            style={{ width: "100%", maxWidth: "550px", height: "auto" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;