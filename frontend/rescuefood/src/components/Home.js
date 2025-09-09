import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import LandingImage from "../components/images/landing_image.jpg";
import AboutImage from "../components/images/About.webp";
import { BACKEND_PATH } from './configs/routesconfig';
import ShimmerCard from "./cards/ShimmerCard";

const Home = () => {
  const navigate = useNavigate();
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const [topRestaurants, setTopRestaurants] = useState([]);
  const [topVolunteers, setTopVolunteers] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Added loading state

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resRestaurants, resVolunteers] = await Promise.all([
          fetch(`${BACKEND_PATH}/rescuefood/api/v1/top-restaurants`).then(res => res.json()),
          fetch(`${BACKEND_PATH}/rescuefood/api/v1/top-volunteers`).then(res => res.json())
        ]);
        setTopRestaurants(resRestaurants);
        setTopVolunteers(resVolunteers);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false); // ✅ Stop shimmer when both API calls finish
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-[#ECE852] min-h-screen flex flex-col items-center p-10">
      <style>
        {`
          @keyframes scroll-horizontal {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>

      {/* Header */}
      <h1 className="text-[#5CB338] text-6xl font-extrabold mb-4">SharePlate</h1>
      <p className="text-black text-lg max-w-lg text-center mb-6">
        Join hands to eliminate hunger and provide food to those in need.
      </p>

      {/* Main Section */}
      <div className="bg-black rounded-lg shadow-lg w-full max-w-4xl relative overflow-hidden">
        <div
          className="absolute inset-0 w-full h-[500px] bg-cover bg-center rounded-lg"
          style={{ backgroundImage: `url(${LandingImage})` }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center h-[500px] p-8">
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { text: "RESTAURANT", path: "/restaurant/login" },
              { text: "VOLUNTEER", path: "/volunteer/login" },
              { text: "ABOUT", action: () => scrollToSection(aboutRef) },
              { text: "CONTACT", action: () => scrollToSection(contactRef) },
            ].map(({ text, path, action }) => (
              <button
                key={text}
                onClick={path ? () => navigate(path) : action}
                className="bg-[#FFC145] text-[#FB4141] text-xl font-bold py-3 px-6 rounded-lg shadow-md hover:bg-yellow-500 transition duration-300 ease-in-out"
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section
        ref={aboutRef}
        className="w-full max-w-4xl mt-20 p-10 bg-[#ECE852] rounded-lg shadow-lg flex flex-col md:flex-row items-center"
      >
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={AboutImage}
            alt="About SharePlate"
            className="rounded-lg shadow-lg w-64 h-64 object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 md:pl-10 mt-6 md:mt-0">
          <h2 className="text-4xl font-bold text-[#5CB338] mb-4">About Us</h2>
          <p className="text-black text-lg leading-relaxed">
            SharePlate is a platform dedicated to reducing food waste and
            helping those in need. We connect restaurants with volunteers to
            ensure surplus food reaches the right people. Join us in making a
            difference today!
          </p>
        </div>
      </section>

      {/* Top Contributors Section */}
      <div className="w-full max-w-6xl mt-20">
        <h2 className="text-3xl font-bold text-[#5CB338] mb-6 text-center">Top Contributors</h2>

        {/* Top Restaurants */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-[#FB4141] mb-4 text-center">Restaurants</h3>
          <div className="overflow-hidden whitespace-nowrap">
            <div
              className="inline-block space-x-6"
              style={{ display: "flex", animation: "scroll-horizontal 20s linear infinite" }}
            >
              {loading
                ? Array(6).fill().map((_, i) => <ShimmerCard key={i} />)
                : topRestaurants.map((r, i) => (
                    <div
                      key={i}
                      className="min-w-[250px] bg-white shadow-lg rounded-xl p-4 text-center mx-2"
                    >
                      <h4 className="text-xl font-bold text-[#5CB338]">
                        {r.restaurantName || r.restaurantEmail}
                      </h4>
                      <p className="text-gray-700">{r.restaurantEmail}</p>
                      <p className="text-black font-medium mt-2">Donations: {r.count}</p>
                    </div>
                  ))}
            </div>
          </div>
        </div>

        {/* Top Volunteers */}
        <div>
          <h3 className="text-2xl font-semibold text-[#FB4141] mb-4 text-center">Volunteers</h3>
          <div className="overflow-hidden whitespace-nowrap">
            <div
              className="inline-block space-x-6"
              style={{ display: "flex", animation: "scroll-horizontal 20s linear infinite" }}
            >
              {loading
                ? Array(6).fill().map((_, i) => <ShimmerCard key={i} />)
                : topVolunteers.map((v, i) => (
                    <div
                      key={i}
                      className="min-w-[250px] bg-white shadow-lg rounded-xl p-4 text-center mx-2"
                    >
                      <h4 className="text-xl font-bold text-[#FB4141]">{v.volunteerEmail}</h4>
                      <p className="text-black font-medium mt-2">Assignments: {v.count}</p>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section
        ref={contactRef}
        className="w-full max-w-4xl mt-20 p-10 bg-[#ECE852] text-black rounded-lg shadow-lg text-center"
      >
        <h2 className="text-4xl text-[#5CB338] font-bold mb-6">Contact Us</h2>
        <div className="space-y-4">
          <p className="font-bold text-2xl">SharePlate</p>
          <p>123 Anywhere St., Any City, State, Country 12345</p>
          <p className="font-bold pt-5">Email Address</p>
          <p>test@gmail.com</p>
          <p className="font-bold pt-5">Phone Number</p>
          <p>(123) 456 7890</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 text-center text-gray-700 text-md">
        <p>Made with <span className="text-red-500">❤️</span> by Shantanu</p>
      </footer>
    </div>
  );
};

export default Home;
