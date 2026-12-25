import { Link } from 'react-router-dom'
import "./Header.css"
const Header = () => {
  return (
    <ul className='nav'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contacts">Contacts</Link></li>
        <li><Link to="/news">News</Link></li>
    </ul>
  )
}

export default Header
