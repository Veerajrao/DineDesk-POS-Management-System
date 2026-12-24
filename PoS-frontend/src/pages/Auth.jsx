import React, { useEffect, useState } from "react";
import restaurant from "../assets/images/Gemini_Generated_Image_937a9410a69656eb.png";
import logo from "../assets/images/logo.png";
import Register from "../components/auth/Register";
import Login from "../components/auth/Login";

const quotes = [
  {
    text: "Serve customers the best food with prompt and friendly service in a welcoming atmosphere.",
    author: "Founder of DineDesk",
  },
  {
    text: "Great hospitality turns first-time guests into lifelong regulars.",
    author: "DineDesk",
  },
  {
    text: "Fast orders, smooth tables, and happy guests—every single shift.",
    author: "DineDesk POS",
  },
  {
    text: "Behind every memorable meal is a team powered by clarity and speed.",
    author: "DineDesk",
  },
  {
    text: "Focus on the people at the table. We'll handle the rest.",
    author: "DineDesk",
  },
];

const Auth = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 30000); // Changes every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex items-center justify-center px-6 py-10">
      {/* Full-Screen Background Image */}
      <img
        className="fixed inset-0 w-full h-full object-cover"
        src={restaurant}
        alt="Restaurant Background"
      />

      {/* Dark Overlay for readability */}
      <div className="fixed inset-0 bg-black/65" />

      {/* Main Content Floating Over Background */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Quote Section */}
        <div className="w-full lg:w-1/2 text-white text-center lg:text-left px-2">
          <blockquote className="text-xl md:text-2xl lg:text-3xl italic font-light leading-relaxed drop-shadow-lg transition-all duration-500">
            "{quotes[quoteIndex].text}"
            <span className="block mt-4 text-lg md:text-xl text-yellow-400 font-semibold not-italic">
              - {quotes[quoteIndex].author}
            </span>
          </blockquote>
        </div>

        {/* Floating Glassmorphism Auth Card */}
        <div className="w-full max-w-md max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl bg-[#1a1a1a]/75 backdrop-blur-md border border-white/10 shadow-2xl p-6 sm:p-8">
          <div className="flex flex-col items-center gap-2">
            <img
              src={logo}
              alt="DineAndDesk Logo"
              className="h-24 w-36 object-contain border-none"
            />
          </div>

          <h2 className="text-2xl sm:text-3xl text-center mt-4 font-semibold text-yellow-400 mb-6">
            {isRegister ? "Employee Registration" : "Employee Login"}
          </h2>

          {/* Components */}
          {isRegister ? <Register setIsRegister={setIsRegister} /> : <Login />}

          <div className="flex justify-center mt-6">
            <p className="text-base text-[#ababab]">
              {isRegister
                ? "Already have an account? "
                : "Don't have an account? "}
              <a
                onClick={(e) => {
                  e.preventDefault();
                  setIsRegister(!isRegister);
                }}
                className="text-yellow-400 font-semibold hover:underline cursor-pointer"
                href="#"
              >
                {isRegister ? "Sign In" : "Sign Up"}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;