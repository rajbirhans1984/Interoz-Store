import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav'>
        <div className="nav-logo">Interioz</div>
        <ul className="nav-menu">
          <li><a href='#'>Home</a></li>
          <li><a href='#'>About</a></li>
          <li><a href='#'>Explore Interio</a></li>
          <li><a href='#'>City location</a></li>
          <li className='nav-contact'><a href='#'>Contact</a></li>
        </ul>
    </div>
  )
}

export default Navbar
