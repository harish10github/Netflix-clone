import React,{useState} from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import {signin,signup} from '../../firebase.js'
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {
  const [signstate, setSignstate] = useState('Sign In')
  const [name,setname] = useState('')
  const [email,setemail] =useState('')
  const [password,setpassword] = useState('')
  const [loading,setloading] = useState(false)
  
  const userAuth = async (e)=>{
    e.preventDefault()
    setloading(true)
    if(signstate==='Sign In'){
      await signin(email,password)
    }
    else{
      await signup(name,email,password)
    }
    setloading(false)
  }


  return (
    loading?<div className="login-spinner">
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} alt="" />
      <div className="login-form">
        <h1>{signstate}</h1>
        <form>
          {signstate === 'Sign Up' ? <input type="text" value={name} placeholder='Your Name' onChange={(event)=>{setname(event.target.value)}} />: <></> }
          <input type="email" value={email} placeholder='Email' onChange={(event) => { setemail(event.target.value) }} />
          <input type="password" value={password} placeholder='Password' onChange={(event) => { setpassword(event.target.value) }} />
          <button type='submit' onClick={userAuth}>{signstate}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signstate === 'Sign In' ? <p>New to Netflix? <span onClick={() => { setSignstate('Sign Up') }} >Sign Up Now</span></p> : <p>Already have account? <span onClick={() => { setSignstate('Sign In') }}>Sign In Now</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login