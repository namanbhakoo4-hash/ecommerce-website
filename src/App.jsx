import NavBar from "./components/NavBar";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Mens from "./pages/Mens"; // Import Mens page
import Womens from "./pages/Womens"; // Import Womens page


import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <div className="bg-slate-900">
        <NavBar />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/mens" element={<Mens />} /> {/* Add route for Mens */}
        <Route path="/womens" element={<Womens />} /> {/* Add route for Womens */}
      </Routes>
    </div>
  );
}

export default App;
