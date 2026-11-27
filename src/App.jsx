import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import AboutUs from './pages/AboutUs/AboutUs'
import Features from './pages/Features/Features'
import Help from './pages/Help/Help'
import Pricing from './pages/Pricing/Pricing'
import Header from './components/header/Header'
import Footers from './components/footer/Footers'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about-us' element={<AboutUs />} />
        <Route path='/features' element={<Features />} />
        <Route path='/help' element={<Help />} />
        <Route path='/pricing' element={<Pricing />} />
      </Routes>

      <Footers />
    </BrowserRouter>
  )
}

export default App
