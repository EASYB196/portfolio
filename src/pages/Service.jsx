import React, { useEffect } from "react";
import { serviceData } from "../data/ServiceData";
import { FaArrowDown } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function Service() {
  useEffect(() => {
    AOS.init({
      once: false,             // ✅ animate every time on scroll
      offset: 100,
      duration: 800,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className="relative w-full bg-black text-white py-[170px] flex flex-col items-center px-4 sm:px-10 lg:px-[150px]">
      {/* Section Title */}
      <h1
        className="text-4xl sm:text-6xl font-bold mb-14 text-center"
        data-aos="fade-up"
        data-aos-delay="1000"
        data-aos-once="false"
      >
        My <span className="text-blue-500">Services</span>
      </h1>

      {/* Services Grid */}
      <div className="w-[80%] grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {serviceData.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              id="services"
              className="bg-[#111827] px-8 py-10 rounded-xl shadow-lg text-left border border-transparent 
              hover:border-blue-500 hover:shadow-blue-500/40 hover:scale-105 
              transition duration-300 transform"
              data-aos="zoom-in"
              data-aos-delay={index * 200}
              data-aos-once="false"
            >
              {/* Icon Row */}
              <div className="flex items-center justify-between gap-3 mb-6">
                <Icon className="hover:text-blue-500 text-3xl" />

                <div className="bg-white hover:bg-blue-600 p-3 rounded-full group transition duration-300">
                  <FaArrowDown className="text-black text-sm transition-transform duration-300 group-hover:rotate-[270deg] group-hover:text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold hover:text-blue-500 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-300 text-[18px] leading-relaxed">
                {service.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Service;
