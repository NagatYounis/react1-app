import React from 'react'
import './Login.css'
import { Link } from 'react-router-dom'
const Login = () => {
  return (
    <div className='form'>
      <form action="submit">
      <h2>Login</h2>
      <p>please enter Email and Password</p>
        <div className="form-group">
            <input type="text" placeholder='Email Address' />

        </div>
        <div className="form-group password">
            <input type="text" placeholder='Password'/>
            <Link to="/resetpassword">forgetpassword?</Link>
        </div>
        <div className="form-button">
            <button>Login</button>
        </div>
        <div>
        <span>Don't have an account? </span><Link to="/register">createAccount</Link>
      </div>
      </form>
     
    </div>
  )
}

export default Login
