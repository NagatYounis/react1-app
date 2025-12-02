import React from 'react'
import './footer.css'
const Footer = () => {
  return (
   
   <>
     <div className='footer'>
  <div>
  <div className="logo">
         <h5>Flower power</h5><span>EVENTS AND FLORAL DESIGN</span><h6>since 1970</h6>
      </div>
      <div className="contact">
        <h5>Need help? Call us: (+2) 214 478 5777
</h5>
<span>Opening Hours : Daily, from 10am to 10pm

</span>
      </div>
  </div>
      <div className="payment"><i className="bi bi-paypal">

      </i>
      <i className="bi bi-credit-card"></i></div>
    </div>
    <div className="footer2">
    <span>© Flower Power – All Rights Reserved.</span>
    <ul>
        <li>Terms and Conditions</li>
        <li>Privacy Policy</li>
        <li>Contact Us</li>
        <li>About Us</li>
    </ul>
   </div>
   </>
   
  )
}

export default Footer
