// import React, { useState } from 'react'
// import './Login.css'
// import logo from '../../assets/netflix-logo.png'

// const Login = () => {

  
//   const [signState, setSignState] = useState("Sign In")

//   return (
//     <div className='login'>
//       <img src={logo} className='login-logo' alt='' />
//       <div className='login-form'>
//         <h1>{signState}</h1>
//         <form>
//           {signState==="Sign Up"?<input type='text' placeholder='Your name' />:<></>}

//           <input type='text' placeholder='Your name' />
//              <input type='email' placeholder='Email' />
//                 <input type='password' placeholder='Password' />
//                 <button>{signState}</button>
//                 <div className='form-help'>
//                   <div className='remember'>
//                     <input type='checkbox' />
//                     <label htmlFor=''>Remember Me</label>
//                   </div>
//                   <p>Need Help?</p>
//                 </div>
//         </form>
//         <div className='form-switch'>
//           {signState==="Sign In"? <p>New to Netflix? <span onClick={()=>{setSignState("Sign Up")}}>Sign Up Now</span></p>
//           :<p>Already have account? <span onClick={()=>{setSignState("Sign Up")}}>Sign In Now</span></p>
// } 
//         </div>
//       </div>


//     </div>
//   )
// }

// export default Login

import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/netflix-logo.png'
import { login, signup } from '../../firebase'
import netflix_spinner from '../../assets/netflix-spiiner.gif'

const Login = () => {

  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setLoading] = useState(false);

  const user_auth = async ()=>{
    event.preventDefault();
    setLoading(true);
    if(signState==="Sign In"){
      await login(email, password);
    }else{
      await signup(name, email, password);
    }
    setLoading(false);
  }

  return (
    loading?<div className='login-spinner'>
      <img src={netflix_spinner} alt='' />
    </div>:
    <div className='login'>
      <img src={logo} className='login-logo' alt='Netflix Logo' />
      
      <div className='login-form'>
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" && (
             <input value={name} onChange={(e)=>{setName(e.target.value)}} type='text' placeholder='Your name' />
          )}

   <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type='email' placeholder='Email' />
<input value={password} onChange={(e)=>{setpassword(e.target.value)}} type='password' placeholder='Password' />
          <button onClick={user_auth} type='submit'>{signState}</button>

          <div className='form-help'>
            <div className='remember'>
              <input type='checkbox' id='rememberMe' />
              <label htmlFor='rememberMe'>Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>

        <div className='form-switch'>
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setSignState("Sign In")}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
