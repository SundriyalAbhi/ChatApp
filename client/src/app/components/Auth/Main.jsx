import React, { useState } from 'react'
import { SignUp } from './SignUp'
import { SignIn } from './SignIn'
import ForgotPass from './ForgotPass';
import dynamic from 'next/dynamic';


export const Main = () => {
  const [mode, setMode] = useState("signin"); // Single state for all modes
  const NoSSRSignIn = dynamic(() =>
    import('@/app/components/Auth/SignIn').then(mod => mod.SignIn), {
    ssr: false,
  });
  
  return (
    <>
    
      <div className='' style={{ height: "100vh",  backgroundColor: "#f7f7f7"}}>
        {mode === "signin" ? <NoSSRSignIn setMode={setMode}/> :mode==="signup"?<SignUp setMode={setMode}/>:<ForgotPass setMode={setMode}/> }
        
      </div>
    </>
  );
}
