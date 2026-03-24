

import Chai from "./chai"            //file name can't chnge...

function App() {
  const username = 'Ayushi'
  

  return (
    <> 
  
    <Chai/>

      {/* we uses curly brace{} to represent the variable name unlike in JS it is ( ${} )
      but we cannot write any conditions type rather being expression as it'll not execute then
      Eg: { if(true) return }... */}
      
     <h1>Chai aur React with Vite || {username}</h1> 

     {/* //gives error as only one tag can be exported,multiple tags can't be return...
     //so eventually we uses fragments to overcome this prblm.. */}


    </>
  )
}

export default App
