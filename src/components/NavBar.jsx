import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '/src/assets/cineVectorLogo2.png'
import './NavBar.css'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
const NavBar = () => {
  const navigate = useNavigate();
  return (
    <div className='padding-wrapper'>
    <nav className='navbar'>
    <div className="navbar-inner">
      <div className='navbar-left'>
        <img src={logo} alt="CineVector" className="logo"/>
        </div>
        <div className='navbar-center'>
        <input type="text" placeholder='Search...' className='searchBar'/>
        </div>
        {/* <div className='navbar-brand'>
            <Link to="/">Movie App</Link>
        </div> */}
        <div className='navbar-right'>
        <NotificationsNoneOutlinedIcon fontSize='small'/>
        
        {/* <Link to="/">Home</Link>  */}
        {/* <Link to="/Favourites">F</Link> */}
        <FavoriteBorderIcon fontSize='small'onClick={() => navigate('/Favourites')}/>
        </div>
        </div>
    </nav>
    </div>
  )
}

export default NavBar