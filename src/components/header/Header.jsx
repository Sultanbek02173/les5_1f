import { NavLink } from 'react-router-dom';
import './header.css'
import logo from '../../assets/Logo.png'

export default function Header() {
  return (
    <header className='container header-main'>
      <div className='header-logo'>
        <img src={logo} alt="logo" />
      </div>
      <nav className='header-nav'>
        <NavLink to={'/'}>
          <li>Home</li>
        </NavLink>
        <NavLink to={'/features'}>
          <li>Features</li>
        </NavLink>
        <NavLink to={'/pricing'}>
          <li>Pricing</li>
        </NavLink>
        <NavLink to={'/about-us'}>
          <li>About Us</li>
        </NavLink>
        <NavLink to={'/help'}>
          <li>Help</li>
        </NavLink>
      </nav>
      <button>Book A Meeting</button>
    </header>
  )
}
