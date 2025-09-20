// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { NavData } from "../data/NavData";
// import { FaBars, FaTimes } from "react-icons/fa";

// function NavBar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav
//       className="w-full fixed top-0 left-0 z-50 bg-black text-white shadow-md"
//       data-aos="fade-down"
//       data-aos-delay="1000"
//       data-aos-duration="500"
//     >
//       {/* Top Bar: Logo + Hamburger */}
//       <div className="flex w-full items-center justify-between px-4 py-6 lg:px-[180px] lg:py-8">
//         {/* Logo (always on the left) */}
//         <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">
//           Portfolio.
//         </h1>

//         {/* Hamburger Icon - Mobile Only */}
//         <div
//           className="lg:hidden text-2xl cursor-pointer"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <FaTimes /> : <FaBars />}
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden lg:flex gap-16 ml-24">
//           {NavData.map((item, index) => (
//             <li
//               key={index}
//               className={`transition text-2xl font-bold hover:border-b-4 hover:rounded-b-[3px] hover:border-blue-500 hover:text-blue-500 ${
//                 item.name === "Home"
//                   ? "text-blue-500 border-b-4 border-blue-500 rounded-b-[3px]"
//                   : ""
//               }`}
//             >
//               <NavLink to={item.link} className="transition duration-500" data-aos="fade-in"
//               data-aos-delay={index * 800}
//               data-aos-once="false">
//                 {item.name}
//               </NavLink>
//             </li>
            
//           ))}
          
//         </ul>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <ul className="lg:hidden bg-black px-6 py-4 space-y-4 text-center">
//           {NavData.map((item, index) => (
//             <li
//               key={index}
//               className={`transition duration-500 hover:text-blue-500 ${
//                 item.name === "Home" ? "text-blue-500" : ""
//               }`}
//             >
//               <NavLink
//                 to={item.link}
//                 className="block text-lg transition duration-500"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 {item.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>
//       )}
//     </nav>
//   );
// }

// export default NavBar;
import React, { useState } from "react";
import { NavData } from "../data/NavData";
import { FaBars, FaTimes } from "react-icons/fa";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="w-full fixed top-0 left-0 z-50 bg-black text-white shadow-md"
      data-aos="fade-down"
      data-aos-delay="1000"
      data-aos-duration="500"
    >
      {/* Top Bar: Logo + Hamburger */}
      <div className="flex w-full items-center justify-between px-4 py-6 lg:px-[180px] lg:py-8">
        {/* Logo (always on the left) */}
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">
          Portfolio.
        </h1>

        {/* Hamburger Icon - Mobile Only */}
        <div
          className="lg:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-16 ml-24">
          {NavData.map((item, index) => (
            <li
              key={index}
              className={`transition text-2xl font-bold hover:border-b-4 hover:rounded-b-[3px] hover:border-blue-500 hover:text-blue-500 ${
                item.name === "Home"
                  ? "text-blue-500 border-b-4 border-blue-500 rounded-b-[3px]"
                  : ""
              }`}
            >
              <a
                href={`#${item.link}`} // 🔑 this now scrolls to section
                className="transition duration-500"
                data-aos="fade-in"
                data-aos-delay={index * 800}
                data-aos-once="false"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="lg:hidden bg-black px-6 py-4 space-y-4 text-center">
          {NavData.map((item, index) => (
            <li
              key={index}
              className={`transition duration-500 hover:text-blue-500 ${
                item.name === "Home" ? "text-blue-500" : ""
              }`}
            >
              <a
                href={`#${item.link}`} // 🔑 scrolls on mobile too
                className="block text-lg transition duration-500"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default NavBar;

