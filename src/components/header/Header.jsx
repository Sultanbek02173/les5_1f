import { NavLink } from 'react-router-dom';
import './header.css'

export default function Header() {
  return (
    <header>
      <nav>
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
    </header>
  )
}
