import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './views/Home/Home';
import AboutUs from './views/AboutUs/AboutUs';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import './app.scss';
import Events from './views/Events/Events';

function App() {
  return (
    <div className="app">
        <BrowserRouter>
          {/* Navbar */}
          <Navbar/>
          {/* Tutaj tworzymy nasze ścieżki. Ten fragment nie jest widoczny na stronie */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
          <Footer/>
        </BrowserRouter>
    </div>
  )
}

export default App
