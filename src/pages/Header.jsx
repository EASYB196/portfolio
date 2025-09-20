// import React from "react";

// import { Link } from "react-router-dom";
// import {
//   FaDownload,
//   FaGithub,
//   FaLinkedin,
//   FaTwitter,
//   FaYoutube,
// } from "react-icons/fa";
// import image1 from "../images/My Profile2.png";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";
// import "../App.css";
// import "../index.css";

// function Header() {
//   useEffect(() => {
//     AOS.init({ once: false });
//   }, []);
//   return (
//     <div>
//       <section className="home   flex flex-col lg:flex-row items-center  h-full text-white pt-[100px] lg:pt-[250px] px-[17%] lg:px-[12%] overflow-hidden">
//         <div
//           className="home-info mr-28 lg:gap-20 mb-20 lg:mt-24 w-full lg:w-1/2 "
//           data-aos="fade-right"
//           data-aos-delay="3000"
//           data-aos-duration="1000"
//         >
//           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
//             Israel Boluwatife
//           </h1>

//           <h2
//             className="text-2xl sm:text-3xl  lg:text-4xl font-bold py-1 mt-3 lg:mb-4"
//             data-aos="fade-up"
//             data-aos-duration="1000"
//           >
//             I am a{" "}
//             <span className="relative top-2 inline-block ml-2 h-[5vh] w-[80vw] sm:w-[50vw] md:w-[40vw] lg:w-[25vw] overflow-hidden whitespace-nowrap">
//               {["Frontend Developer", "Designer", "Youtuber"].map(
//                 (title, index) => (
//                   <span
//                     key={index}
//                     className="absolute left-0 top-0 text-transparent [-webkit-text-stroke:0.7px_#3b82f6] animate-display-text"
//                     style={{ animationDelay: `${index * 2}s` }}
//                   >
//                     <span className="relative z-10">{title}</span>
//                     <span
//                       className="absolute bottom-0 left-0 h-[2px] bg-blue-500 z-0 animate-fill-text"
//                       style={{ animationDelay: `${index * 2}s` }}
//                     ></span>
//                   </span>
//                 )
//               )}
//             </span>
//           </h2>

//           <p className="text-base sm:text-lg  py-2 mb-10">
//             I'm a dedicated creative professional focused on crafting impactful
//             digital solutions from clean code to engaging design.
//             <br className="hidden sm:block" />
//             With a passion for innovation and storytelling, I aim to turn ideas
//             into experiences that connect and inspire.
//           </p>

//           <div className="btn-sci flex flex-col sm:flex-row items-start sm:items-center gap-8">
//             <Link
//               to="/"
//               className="btn inline-flex items-center px-[30px] py-[14px] bg-blue-500 rounded-full shadow-[0_0_7px_blue] text-white font-bold text-base sm:text-lg transition duration-300 hover:border-2 hover:bg-[transparent] hover:text-blue-500 hover:shadow-none hover:border-blue-500"
//             >
//               Download CV
//               <FaDownload className="ml-2 w-5 h-5 text-white hover:text-blue-500 transition" />
//             </Link>

//             <div className="sci flex gap-3">
//               <Link
//                 to="https://github.com/EasyB196"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
               
//               >
//                 <FaGithub className="text-white text-xl" />
//               </Link>
//               <Link
//                 to="https://www.linkedin.com/in/israel-boluwatife-173060327/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
//               >
//                 <FaLinkedin className="text-white text-xl" />
//               </Link>
//               <Link
//                 to="https://twitter.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
//               >
//                 <FaTwitter className="text-white text-xl" />
//               </Link>
//               <Link
//                 to="https://youtube.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
//               >
//                 <FaYoutube className="text-white text-xl" />
//               </Link>
//             </div>
//           </div>
//         </div>
//         <div
//           className="home-img  mt-10 lg:mt-0 w-full lg:w-[28vw] flex justify-center"
//           data-aos="fade-left"
//           data-aos-delay="1500"
//           data-aos-duration="1000"
//         >
//           <div className="image-box relative w-[70vw] sm:w-[50vw] lg:w-full h-[50vh] lg:h-[60vh] p-[5px] rounded-full flex items-center justify-center">
//             {/* Ring */}
//             <div
//               className="absolute w-full h-full rounded-full border-[4px] border-r-blue-500 border-l-blue-500 border-t-transparent border-b-transparent animate-ring-spin-slow z-[1] [backface-visibility:hidden] [will-change:transform]"
//               style={{ animationDelay: "0.3s" }}
//             ></div>

//             {/* Image */}
//             <div className="relative w-full h-full rounded-full flex justify-center  overflow-hidden border-2 border-black z-[2]">
//               <img
//                 src={image1}
//                 alt=""
//                 className="absolute w-full h-full object-cover rounded-full bg-black mix-blend-lighten"
//               />
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Header;

import React, { useEffect } from "react";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import image1 from "../images/My Profile2.png";
import AOS from "aos";
import "aos/dist/aos.css";
import "../App.css";
import "../index.css";

function Header() {
  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  return (
    <div>
      <section className="home flex flex-col lg:flex-row items-center h-full text-white pt-[100px] lg:pt-[250px] px-[17%] lg:px-[12%] overflow-hidden">
        {/* Left Side - Info */}
        <div
          className="home-info mr-28 lg:gap-20 mb-20 lg:mt-24 w-full lg:w-1/2"
          data-aos="fade-right"
          data-aos-delay="3000"
          data-aos-duration="1000"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Israel Boluwatife
          </h1>

          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold py-1 mt-3 lg:mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            I am a{" "}
            <span className="relative top-2 inline-block ml-2 h-[5vh] w-[80vw] sm:w-[50vw] md:w-[40vw] lg:w-[25vw] overflow-hidden whitespace-nowrap">
              {["Frontend Developer", "Designer", "Youtuber"].map(
                (title, index) => (
                  <span
                    key={index}
                    className="absolute left-0 top-0 text-transparent [-webkit-text-stroke:0.7px_#3b82f6] animate-display-text"
                    style={{ animationDelay: `${index * 2}s` }}
                  >
                    <span className="relative z-10">{title}</span>
                    <span
                      className="absolute bottom-0 left-0 h-[2px] bg-blue-500 z-0 animate-fill-text"
                      style={{ animationDelay: `${index * 2}s` }}
                    ></span>
                  </span>
                )
              )}
            </span>
          </h2>

          <p className="text-base sm:text-lg py-2 mb-10">
            I'm a dedicated creative professional focused on crafting impactful
            digital solutions from clean code to engaging design.
            <br className="hidden sm:block" />
            With a passion for innovation and storytelling, I aim to turn ideas
            into experiences that connect and inspire.
          </p>

          {/* Buttons & Socials */}
          <div className="btn-sci flex flex-col sm:flex-row items-start sm:items-center gap-8">
            {/* ✅ Download CV */}
            <a
              href="/cv.pdf" // <-- replace with your actual CV file path
              download
              className="btn inline-flex items-center px-[30px] py-[14px] bg-blue-500 rounded-full shadow-[0_0_7px_blue] text-white font-bold text-base sm:text-lg transition duration-300 hover:border-2 hover:bg-[transparent] hover:text-blue-500 hover:shadow-none hover:border-blue-500"
            >
              Download CV
              <FaDownload className="ml-2 w-5 h-5 text-white hover:text-blue-500 transition" />
            </a>

            {/* ✅ Social Links */}
            <div className="sci flex gap-3">
              <a
                href="https://github.com/EasyB196"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
              >
                <FaGithub className="text-white text-xl" />
              </a>

              <a
                href="https://www.linkedin.com/in/israel-boluwatife-173060327/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
              >
                <FaLinkedin className="text-white text-xl" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
              >
                <FaTwitter className="text-white text-xl" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex p-2 border-2 border-blue-500 rounded-full text-blue-500 hover:bg-blue-600"
              >
                <FaYoutube className="text-white text-xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div
          className="home-img mt-10 lg:mt-0 w-full lg:w-[28vw] flex justify-center"
          data-aos="fade-left"
          data-aos-delay="1500"
          data-aos-duration="1000"
        >
          <div className="image-box relative w-[70vw] sm:w-[50vw] lg:w-full h-[50vh] lg:h-[60vh] p-[5px] rounded-full flex items-center justify-center">
            {/* Ring */}
            <div
              className="absolute w-full h-full rounded-full border-[4px] border-r-blue-500 border-l-blue-500 border-t-transparent border-b-transparent animate-ring-spin-slow z-[1] [backface-visibility:hidden] [will-change:transform]"
              style={{ animationDelay: "0.3s" }}
            ></div>

            {/* Image */}
            <div className="relative w-full h-full rounded-full flex justify-center overflow-hidden border-2 border-black z-[2]">
              <img
                src={image1}
                alt="Profile"
                className="absolute w-full h-full object-cover rounded-full bg-black mix-blend-lighten"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Header;
