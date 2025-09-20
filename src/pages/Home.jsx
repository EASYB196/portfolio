// import React from "react";
// import NavBar from "../components/NavBar";
// import Header from "./Header";
// import Service from "./Service";
// import Resume from "./Resume";
// import Portfolio from "./Portfolio";
// import Contact from "./Contact"
// const Home = () => {
//   return (
//     <>
//       <NavBar />
//       <Header />
//       <Service />
//       <Portfolio />
//       <Resume />
//       <Contact/>
//     </>
//   );
// };

// export default Home;
import React from "react";
import NavBar from "../components/NavBar";
import Header from "./Header";
import Service from "./Service";
import Resume from "./Resume";
import Portfolio from "./Portfolio";
import Contact from "./Contact";

const Home = () => {
  return (
    <>
      <NavBar />

      <section id="home">
        <Header />
      </section>

      <section id="services">
        <Service />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>

      <section id="resume">
        <Resume />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
};

export default Home;
