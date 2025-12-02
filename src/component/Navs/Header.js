import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
      <div className="logo">
         <h5>Flower power</h5><span>EVENTS AND FLORAL DESIGN</span><h6>since 1970</h6>
      </div>
      <div className="nav-links">
        <ul>
        <li>
            <Link to="/" >home</Link>
        </li>
        <li>
            <Link to="/product">shop <i className="bi bi-chevron-down"></i></Link>
        </li>
        <li>
            <Link  to="/clients">services <i className="bi bi-chevron-down"></i></Link>
        </li>
        <li>
            <Link to="/aboutus">clients</Link>
        </li>
        <li>
            <Link to="/contactus">contact us</Link>
        </li>
        </ul>
      </div>
      <div className="header-icons">
        <div className="search-icon">
        <i className="bi bi-search"></i>
        </div>
 <div className="user-icon">
 <Link to="/login"><i class="bi bi-person"></i></Link>
 </div>
 <div className="heat-icon">
    <span>0</span>
 <i className="bi bi-suit-heart"></i>
 </div>
 <div className="shopping">
 <span>0</span>
<Link to="/cart"> <i className="bi bi-bag-fill"></i></Link>
 </div>
      </div>
    </div>
  )
}

export default Header
