import { useState } from 'react'           //Hooks also comes from this lib...
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter , setCounter] = useState(15) 
  // it is in the form of array containing only 2 values 
   //here counter is variable and setCounter is function which changes counter...



  // let counter = 15         //as this variable can't update in UI so we use upper useState method hook

  const addValue = () => {

    counter = counter + 1 ;
      console.log("Value added: " , counter);   
      setCounter(counter)              //new counter value got here 
      // OR...   
      // setCounter(counter + 1)             //any method can run the same
  }

  const removeValue = () => {
    if(counter <= 0 ){
      console.log('Not possible as number less than 0');
    }else{
    counter = counter - 1 ;
      console.log("Value remove: " , counter);       
      setCounter(counter)
    }
  }


  //but here UI updation does't supported as it is controlled by React
  // also in JS multiple code to be written for multiple changes in counter variable but,
  //  react library doesn't require that much of work...
  // Hence, we use Hooks in React



  return (
    <>
     <h1>Chai aur React</h1>

     <h2>Counter value: {counter}</h2>

     <button onClick={addValue} > Add Value </button>
      <br />
     <button onClick={removeValue} > Remove Value </button>

    </>
  )
}

export default App
