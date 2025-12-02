//import { Link } from "react-router-dom";
import { useState } from 'react';
import './Nav.css'
import { Link } from 'react-router-dom';
const HeaderTop = () => {
 const [toggle,setToggle]  = useState(false);
  return (
    <div className="header-top">
      <div
        onClick={() => setToggle((prev) => !prev)}
        className="header-top-menu"
      >
        {toggle ? <i className="bi bi-x"></i> : <i className="bi bi-text-left"></i>}
      </div>
      <div className="header-top-phone">
        <i className="bi bi-telephone-fill"></i> 123-456-789
      </div>
      <div className="header-top-text">Welcome To Online Book Store</div>
      {/* <Link to="/login" className="header-top-link">
        <i className="bi bi-person-fill"></i> Login
      </Link> */}
        <Link to="/login"><i className="bi bi-person"></i></Link>
    
    </div>
  );
};

export default HeaderTop;
