import { useCallback, useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length,setLenght]=useState(6);
  const [numberallowed,setnumberAllowed]=useState('false');
  const[charallowed,setcharAllowed]=useState('false');
  const [password,setPassword]=useState('');

  const passwordRef=useRef(null);

  const generatePassword=useCallback(()=>{
     let pass="";
     let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

     if(numberallowed)
      str+="0123456789";

     if(charallowed)
      str+="!@#$%^&*()_+{}[]:;<>,.?/~`-=";

     for(let i=0;i<length;i++){
      const char=Math.floor(Math.random()*str.length);
      pass+=str.charAt(char);
     }
     setPassword(pass);
  },[length,numberallowed,charallowed]);

  useEffect(()=>{
    generatePassword();

  },[length,numberallowed,charallowed])

  const copyToClipboard=()=>{
    window.navigator.clipboard.writeText(password);
    passwordRef.current.select();
  }

  return (
    
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-blue-800 text-black-500'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow bg-white rounded-lg overflow-hidden'>
          <input type='text' value={password}  className='outline-none w-full py-1 px-3' placeholder='password' readOnly   ref={passwordRef}/>
             <button onClick={copyToClipboard} className='outline-none bg-gray-700 text-black px-3 py-0.5 shrink-0'>copy</button>

            
        


          </div>
            <div className='flex items-center gap-x-1'>
              <input 
              type="range"
              value={length}
              min="6"
              max="20"
              className='cursor-pointer'
              onChange={(e)=>setLenght(e.target.value)}
              ></input>

              <label htmlFor='length'>Length:{length}</label>
             </div>

              <div className='flex items-center gap-x-1'>
              <input 
              type="checkbox"
              defaultChecked={numberallowed}
              onChange={()=>setnumberAllowed((prev)=>!prev)}
              
              ></input>

              <label htmlFor='number'>Number</label>
             </div>

              <div className='flex items-center gap-x-1'>
              <input 
              type="checkbox"
              defaultChecked={charallowed}
              onChange={()=>setcharAllowed((prev)=>!prev)}
              
             
              ></input>

              <label htmlFor='char'>Character</label>
             </div>

         
      </div>
    
  )
}

export default App
