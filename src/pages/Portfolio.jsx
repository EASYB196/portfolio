import React, { useState, useEffect } from "react";
import { ProjectData } from "../data/ProjectData";
import AOS from "aos";
import { FaArrowDown, FaChevronLeft, FaChevronRight, FaGithub } from "react-icons/fa";

const Portfolio = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showContent, setShowContent] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? ProjectData.length - 1 : prev - 1));
    setShowContent(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === ProjectData.length - 1 ? 0 : prev + 1));
    setShowContent(false);
  };

  useEffect(() => {
    const auto = setInterval(() => {
      setCurrentIndex((prev) => (prev === ProjectData.length - 1 ? 0 : prev + 1));
      setShowContent(false);
    }, 5000);

    return () => clearInterval(auto);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timeout);
  }, [currentIndex]);

  const { title, description, image, live, github, tech } = ProjectData[currentIndex];

  return (
    <section className="portfolio py-32" id="portfolio">
      <h1
        className="text-5xl font-bold pb-24 text-center"
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-once="false"
      >
        Latest <span className="text-blue-500">Project</span>
      </h1>

      <div className="portfolio-container grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-20">
        {/* Left Side */}
        <div className="portfolio-box">
          <div className="portfolio-details">
            <p
              className={`num text-[5rem] md:text-[8rem] text-transparent stroke-white leading-none transition-opacity duration-700 ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              0{currentIndex + 1}
            </p>
            <h3
              className={`text-3xl md:text-[3.5rem] font-bold my-8 transition-all duration-700 delay-150 ${
                showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {title}
            </h3>
            <p
              className={`text-lg md:text-[1.4rem] mb-6 transition-opacity duration-700 delay-300 ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              {description}
            </p>

            <div
              className={`tech text-base md:text-lg font-bold text-blue-500 border-b border-white pb-4 md:pb-8 transition-opacity duration-700 delay-500 ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              <p>{tech}</p>
            </div>

            <div
              className={`live-github mt-4 flex gap-6 transition-opacity duration-700 delay-700 ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Live Project Link */}
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex relative p-5 transition duration-500 text-lg text-white rounded-full bg-gray-900"
              >
                <span className="absolute top-[-60%] left-1/2 transform -translate-x-1/2 scale-90 opacity-0 group-hover:opacity-100 group-hover:top-[-70%] group-hover:scale-100 transition duration-200 text-sm whitespace-nowrap px-3 py-2 rounded-lg pointer-events-none bg-white text-black">
                  Live Project
                </span>
                <FaArrowDown className="text-white group-hover:text-blue-500 group-hover:rotate-[135deg] transition-transform duration-300" />
              </a>

              {/* GitHub Link */}
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex relative p-5 transition duration-500 text-lg text-white rounded-full bg-gray-900"
              >
                <span className="absolute top-[-60%] left-1/2 transform -translate-x-1/2 scale-90 opacity-0 group-hover:opacity-100 group-hover:top-[-70%] group-hover:scale-100 transition duration-200 text-sm whitespace-nowrap px-3 py-2 rounded-lg pointer-events-none bg-white text-black">
                  Github Repository
                </span>
                <FaGithub className="text-white group-hover:text-blue-500 transition duration-300" />
              </a>
            </div>
          </div>

          {/* Number selector */}
          <div className="mt-10 flex gap-4 text-lg md:text-2xl">
            {ProjectData.map((_, i) => (
              <span
                key={i}
                className={`cursor-pointer px-2 ${
                  i === currentIndex ? "text-blue-500 font-bold scale-110" : "opacity-50"
                }`}
                onClick={() => setCurrentIndex(i)}
              >
                0{i + 1}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="portfolio-box">
          <div className="portfolio-carousel relative">
            <div
              className={`img-slide flex justify-center items-center transition-all duration-700 ease-in-out ${
                showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <img
                src={image}
                alt={`Slide ${currentIndex + 1}`}
                className="w-full h-[40vh] md:h-[60vh] object-cover rounded-md shadow-lg"
              />
            </div>
            <div
              className={`navigation absolute bottom-[-60px] right-5 flex gap-4 transition-opacity duration-700 delay-[850ms] ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              <button
                onClick={prevSlide}
                className="arrow-left bg-gray-600 hover:border-2 hover:border-blue-500 p-3 md:p-4 rounded-sm shadow-md transition"
              >
                <FaChevronLeft className="text-gray-300 hover:text-blue-500 text-lg md:text-xl" />
              </button>
              <button
                onClick={nextSlide}
                className="arrow-right bg-gray-600 hover:border-2 hover:border-blue-500 p-3 md:p-4 rounded-sm shadow-md transition"
              >
                <FaChevronRight className="text-gray-300 hover:text-blue-500 text-lg md:text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

