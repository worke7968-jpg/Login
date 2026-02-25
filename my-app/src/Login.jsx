import React from 'react'
import './Login.css'    


function Login() {
  return (
    <div className='login'>
        <div className='login_container'>
            <form action="">
                <h1>Sign Up</h1>
                <input type="text" placeholder='Enter Username' />
                <input type="password" placeholder='Enter Password' />
                <p><a href="">Forgot password?</a></p>
                <button className='btn1'>Login</button>

                <span>Don't have an account?  <a href="">Sign Up</a></span>

                
            </form>
        </div>
    </div>
  )
}

export default Login