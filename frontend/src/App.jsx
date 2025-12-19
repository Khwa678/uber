import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import BikeRide from "./pages/BikeRide";
import CarRide from "./pages/CarRide";
import Trips from "./pages/Trips";
import Profile from "./pages/Profile";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* DEFAULT PAGE */}
        <Route path="/" element={<Login />} />

        {/* MAIN APP */}
        <Route path="/home" element={<Home />} />
        <Route path="/ride/bike" element={<BikeRide />} />
        <Route path="/ride/car" element={<CarRide />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
