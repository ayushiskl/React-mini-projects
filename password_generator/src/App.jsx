import { useState,useCallback ,useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllow,setNumber] = useState(false)
  const[charAllow,setCharacter] = useState(false)
  const [password,setPassword] = useState("")


  //useRef hook...(used to give reference of 1 to another)

  const passwordRef = useRef(null)

  
  //useCallback hook...(it allows a function and array of dependencies inside it)
  const passwordGenerator = useCallback( () => {   
        let pass=""
        let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllow) 
      str+="0123456789"
    if(charAllow)
      str+="!@#$%^&*_-+=|[]{}`'"

    for(let i=1 ; i<=length ; i++){
        let char = Math.floor(Math.random()*str.length + 1)   //gives index for str

        pass+=str.charAt(char)

    }

    setPassword(pass)

  },[length,numberAllow,charAllow,setPassword])


  const copyPasswordToClipboard = useCallback( ()=> {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,99);  //we only use useRef hook for this style purpose 
                                      //otherwise, copying to clipboard can be done only by below process itself

    window.navigator.clipboard.writeText(password)

    //in react after compiling we have window object but when we work on server side it doesn't contain window obj...

  } , [password])



  //passwordGenerator()            //not the right way to call & it generates error also...

  //So,we use another hook ie., useEffect hook...

  useEffect( ()=> {
    passwordGenerator()
  } , [length,numberAllow,charAllow,passwordGenerator])
  


  return (
    <>
      <div className='w-full mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800'>

        <h3 className='text-white text-center'>Password Generator</h3>
        
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        
        <input 
           type="text" 
           value={password}
           className='outline-none w-full py-1 px-3' 
           placeholder='password' 
           readOnly
           ref={passwordRef}      //given reference for useRef hook...
        />

        <button
          onClick={copyPasswordToClipboard}          //method for copying password to clipboard
          className='outline-none bg-blue-700 text-black px-3 py-0.5 shrink-0'>
          Copy
          </button>


      </div>

      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={ (e)=>{setLength(e.target.value)} }
          />
          <label>Length:{length}</label>

        </div>

        <div className='flex items-center gap-x-1'>
        <input type="checkbox" 
           defaultChecked={numberAllow}
           id="numberInput"
            onChange={ ()=>{
              setNumber((prev) => !prev);  

                  //if we set true in setNumber then checkmark will change but value is always true hence we use this...
                  //by using prev and !prev it chnage true to false and vice-versa...

            }}
          />
          <label htmlFor="numberInput">Numbers</label>

        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={charAllow}
          id="characterInput"
          onChange={ () => {
            setCharacter( (prev) => !prev);
          }} 
          />
          <label htmlFor="characterInput">Characters</label>

        </div>

      </div>

      </div>
    </>
  )
}

export default App
