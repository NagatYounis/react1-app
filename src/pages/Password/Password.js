import React from 'react'
import { Link } from 'react-router-dom'

const Password = () => {
  return (
    <div className='form'>
    <form action="submit">
    <h2>Reset your password
</h2>
    <p>We will send you an email to reset your password.</p>
      <div className="form-group">
          <input type="text" placeholder='Email Address' />

      </div>
     
      <div className="form-button">
          <button>Login</button>
      </div>
      <div>
      <span>Remember Your Password? </span><Link to="/login">Sign In</Link>
    </div>
    </form>
   
  </div>
  )
}

export default Password
