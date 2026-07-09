import Navbar from "./Components/NavbarComponent";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";
import ServicesPage from "./Pages/ServicesPage";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import Footer from "./Components/FooterComponent";
import WeatherAPI from "./Pages/WeatherAPI";

// import Greeting from './Greeting.jsx'
function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/"  element={<HomePage />} />
          <Route path="/about"  element={<AboutPage />} />
          <Route path="/contact"  element={<ContactPage />} />
          <Route path="/services"  element={<ServicesPage />} />
          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup"  element={<SignupPage />} />
          <Route path="/weather"  element={<WeatherAPI />} />

          </Routes>
          <Footer />
      </Router>

      {/* <div>
        <h1>Hello World</h1>
      </div>
<Greeting/> */}
    </>
  );
}

export default App;
