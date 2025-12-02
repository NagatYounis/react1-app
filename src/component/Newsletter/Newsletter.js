import React from 'react'
import "./news.css"
const Newsletter = () => {
  return (
    <div className='letter'>
 <div>
 <h1>Join our newsletter and get…
</h1>
<h6>Join our email subscription now to get updates on promotions and coupons.

</h6>
<div className="input">
<input type='text' placeholder='Enter Your Email here...'/>
<i className="bi bi-send"></i>
</div>
 </div>

<div className="social">
<i className="bi bi-facebook"></i>
<i className="bi bi-instagram"></i>
</div>
    </div>
  )
}

export default Newsletter
