import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import { ResumeTabsData } from "../data/ResumeTabsData";
import { ResumeContent } from "../data/ResumeContent";
import { ResumeCardData } from "../data/ResumeCardData";

import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaVuejs,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";

const iconMap = {
  html: (
    <FaHtml5 className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  css: (
    <FaCss3Alt className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  js: (
    <FaJsSquare className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  react: (
    <FaReact className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  vue: (
    <FaVuejs className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  tailwind: (
    <SiTailwindcss className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  node: (
    <FaNodeJs className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
  mongo: (
    <SiMongodb className="text-white hover:text-blue-600 hover:scale-110 h-[150px] w-[80px]" />
  ),
};

function Resume() {
  const [activeTab, setActiveTab] = useState("Experience");

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section id="resume" className="text-white ml-20 sm:px-8 lg:px-20">
      <div
        className="max-w-8xl mx-auto py-40 flex flex-col lg:flex-row gap-12"
        data-aos="fade-up"
      >
        {/* Left Side Tabs */}
        <div className="lg:w-[34%]" data-aos="fade-right">
          <h2 className="text-8xl sm:text-5xl font-bold mb-6">Why Hire Me?</h2>
          <h2 className="text-gray-300 text-xl font-[700] mb-8 leading-relaxed">
            I combine strong technical expertise with creative thinking to
            develop accessible, user-friendly digital solutions that deliver
            value. Let's work together to build impactful and innovative web
            experiences.
          </h2>

          <div className="flex flex-col gap-4">
            {ResumeTabsData.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-center px-5 py-5 text-xl rounded-md font-medium border ${
                  activeTab === tab
                    ? "text-blue-400 border-blue-500 bg-transparent"
                    : "text-white border-gray-600 bg-[#1e293b] hover:bg-[#334155]"
                } transition duration-300`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side Content */}
        <div className="lg:w-[60%] py-18" data-aos="fade-left">
          <h3 className="text-4xl font-bold mb-4">
            <span className="text-white text-4xl">My</span>{" "}
            <span className="text-blue-500">
              {ResumeContent[activeTab].title.replace("My ", "")}
            </span>
          </h3>

          <h2 className="text-gray-300 leading-relaxed text-xl font-[700]">
            {ResumeContent[activeTab].text}
          </h2>

          {/* Skills Section */}
          {activeTab === "Skills" ? (
            <div className="grid sm:grid-cols-4 gap-6 mt-10">
              {ResumeCardData["Skills"]?.map((item, index) => (
                <div
                  key={index}
                  data-aos="zoom-in"
                  className="bg-[#1e293b] rounded-lg flex flex-col items-center pt-[25px] justify-center h-[150px] transform transition duration-300 group"
                >
                  {iconMap[item.icon]}
                  <span className=" text-white text-xl font-[700] mt-2 mb-4 opacity-0 group-hover:opacity-100 transition duration-300">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          ) : activeTab === "About Me" ? (
            // About Me (Profile Info Layout)
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-6 mt-10">
              {ResumeCardData["About Me"]?.map((item, index) => (
                <div key={index} className="flex gap-8" data-aos="fade-up">
                  <h4 className="text-blue-400 text-xl font-bold mb-1">
                    {item.label}
                  </h4>
                  <p className="text-white text-lg">{item.value}</p>
                </div>
              ))}
            </div>
          ) : (
            // Experience / Education Cards
            <div className="mt-10 grid sm:grid-cols-2 gap-6 max-h-[400px] overflow-y-auto custom-scroll">
              {ResumeCardData[activeTab]?.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#1e293b] border border-gray-600 p-16 rounded-lg shadow-sm hover:border-blue-500 transition duration-200"
                  data-aos="fade-up"
                >
                  {item.year && (
                    <h2 className="text-lg font-[600] text-blue-400 mb-1">
                      {item.year}
                    </h2>
                  )}
                  <h4 className="text-2xl font-semibold text-white flex items-center">
                    {item.role}
                  </h4>
                  {item.company && (
                    <h2 className="text-lg text-gray-400 mb-2 flex items-center before:content-[''] before:w-2 before:h-2 before:bg-blue-500 before:rounded-full before:mr-2">
                      {item.company}
                    </h2>
                  )}
                  <h2 className="text-xl text-gray-300">{item.desc}</h2>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Resume;
