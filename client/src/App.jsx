import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Membership from "./pages/Membership";
import Trainers from "./pages/Trainers";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import CalorieCalculator from "./pages/CalorieCalculator";
import Login from "./pages/Login";
import Register from "./pages/register";
import Dashboard from "./pages/admin/Dashboard";
import Members from "./pages/admin/Members";
import Bookings from "./pages/admin/Bookings";
import Programs from "./pages/admin/Programs";
import AdminTrainers from "./pages/admin/Trainers";
import ContactMessages from "./pages/admin/ContactMessages";
import Memberships from "./pages/admin/Memberships";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Layout() {
  const location = useLocation();

  return (
    <>
      {!location.pathname.startsWith("/admin") && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/calorie-calculator" element={<CalorieCalculator />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/members" element={<Members />} />
        <Route path="/admin/bookings" element={<Bookings />} />
        <Route path="/admin/programs" element={<Programs />} />
        <Route path="/admin/trainers" element={<AdminTrainers />} />
        <Route path="/admin/contact-messages" element={<ContactMessages />} />
        <Route path="/admin/memberships" element={<Memberships />}/>
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;
