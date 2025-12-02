import React from 'react'
import { Link } from 'react-router-dom'
const Register = () => {
  return (
    <div>
       <div className='form'>
      <form action="submit">
      <h2>Login</h2>
      <p>please enter Email and Password</p>
        <div className="form-group">
            <input type="text" placeholder='First Name' />
        </div>
        <div className="form-group">
            <input type="text" placeholder='Last Name' />
        </div>
        <div className="form-group">
            <input type="text" placeholder='Email Address' />
        </div>
        <div className="form-group">
            <input type="text" placeholder='Password'/>
        </div>
        <div className="form-button">
            <button>Login</button>
        </div>
        <div>
        <span>have an account? </span><Link to="/login">Sign In</Link>
      </div>
      </form>
     
    </div>
    </div>
  )
}

export default Register
