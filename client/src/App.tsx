import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ShopNow from "./pages/ShopNow";
import About from "./pages/AboutUs";
import "./index.css";
import Shop from "./pages/Shop";
import Header from "./components/Header";
import FooterNav from "./components/FooterNav";
import FooterBottom from "./components/FooterBottom";
import ProductDetail from './pages/ProductDetail';
import { ContactUs } from "./pages/ContactUs";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shopNow" element={<ShopNow />} />
          <Route path="/shop-all" element={<Shop />} />
          <Route path="/about" element={<About />} /> 
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
        <FooterNav />
        <FooterBottom />
      </div>
    </Router>
  );
}

export default App;
