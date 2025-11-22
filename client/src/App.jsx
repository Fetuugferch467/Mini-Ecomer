import SignupForm from "./pages/Sign-up/Signup";
import { Routes, Route, useLocation } from "react-router-dom";
import SigninForm from "./pages/Signin/Signin";
import Navbar from "./pages/Navbar/Navbar";
import Men from "./components/Mens/Mens";
import Women from "./components/Womens/Women";
import Jewl from "./components/Jewellery/Jewel";
import Electronis from "./components/Electronic/Electronic";
import Cart from "./components/Cart/Cart";
import Hom from "./components/Home/Home";
import Footer from "./pages/Footer/Footer";
import HeroSection from "./pages/Hero/Hero";

const App = () => {
  const location = useLocation();

  // Routes where Navbar & Footer should be hidden
  const hideLayout = ["/", "/signup"];

  return (
    <div>
      {/* Show Navbar only if NOT in hideLayout */}
      {!hideLayout.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<SigninForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/Mens" element={<Men />} />
        <Route path="/women" element={<Women />} />
         <Route path="/cart" element={<Cart></Cart>} />
        <Route path="/jewellery" element={<Jewl />} />
        <Route path="/electronics" element={<Electronis />} />
        <Route
          path="/Home"
          element={
            <>
              <Hom />
              <HeroSection />
            </>
          }
        />
      </Routes>

      {/* Show Footer only if NOT in hideLayout */}
      {!hideLayout.includes(location.pathname) && <Footer />}
    </div>
  );
};

export default App;
