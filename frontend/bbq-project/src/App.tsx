import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Recipes from './pages/Recipes';
import Shop from './pages/Shop';

// Persistant Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Components

function App() {

  return (
    <section>
      <Navbar/>

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
        </Routes>
      </BrowserRouter>

      <Footer/>
    </section>

  )
}

export default App
