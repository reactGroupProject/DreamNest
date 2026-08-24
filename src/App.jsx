// React Router
import {
  HashRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Homepage components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Steps from "./components/Steps";
import CTA from "./components/CTA";

// Pages
import Studio from "./pages/Studio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

// CSS
import "./App.css";


// ========================================
// HOME PAGE
// ========================================
function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Steps />

      <CTA />

      <Features />
    </>
  );
}


// ========================================
// MAIN APP
// ========================================
function App() {

  return (
    <HashRouter>

      <Routes>

        {/* Homepage */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Studio */}
        <Route
          path="/studio"
          element={<Studio />}
        />

        {/* About */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={<Contact />}
        />
        
        {/* Login page */}
        <Route
           path="/login"
           element={<Login />}
        />

        {/* Fallback route for any unknown paths */}
        <Route
          path="*"
          element={<Home />}
        />

      </Routes>

    </HashRouter>
  );
}

export default App;