// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import "./index.css";
// import Home from "./pages/Home";
// import Resume from "./pages/Resume";
// import Portfolio from "./pages/Portfolio";
// import Service from "./pages/Service";
// import Contact from "./pages/Contact";
// import NavBar from "./components/NavBar";

// function App() {
//   return (
//     <>
     
//       <Router>
//        <NavBar />
//         <Routes>
//           <Route element={<Home />} path="/" />
//           <Route element={<Resume />} path="/resume" />
//           <Route element={<Portfolio />} path="/portfolio" />
//           <Route element={<Service />} path="/services" />
//           <Route element={<Contact />} path="/contact" />
//         </Routes>
//       </Router>
//     </>
//   );
// }

// export default App;
import "./index.css";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Home />
    </>
  );
}

export default App;
