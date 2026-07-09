import Navbar from "./Components/NavbarComponent";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import AboutusPage from "./Pages/AboutusPage";
import SignupPage from "./Pages/SignupPage";
import LoginPage from "./Pages/LoginPage";
import ContactPage from "./Pages/ContactPage";
import CourseCard from "./Pages/CoursePage";
import ProgramPage from "./Pages/ProgramPage";
import Footer from "./Components/FooterComponent";
import WeatherAPI from "./Pages/WeatherAPI";
// import Counter from "./Counter";
// import Welcome from "./welcome";
function App() {
  return (
    <>
      {/* <div>
      <h1>Hello, World!</h1>
    </div>

    <Welcome name="Ram" />
    <Welcome name="Shyam" />

    <Counter /> */}

      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutusPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path='/login' element={<LoginPage/>} />
          <Route path='/contact' element={<ContactPage/>} />
          <Route path='/courses' element={<CourseCard/>} />
          <Route path='/programs' element={<ProgramPage/>} />
          <Route path='/weather' element={<WeatherAPI/>} />

        </Routes>
        <Footer/>
      </Router>
    </>
  );
}

export default App;
