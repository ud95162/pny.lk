import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ShopNow from './pages/ShopNow';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shopNow" element={<ShopNow />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;