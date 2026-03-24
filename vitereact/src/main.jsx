import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

function MyApp() {
  return(
    <div>
      <h1>Custom App!</h1>
    </div>
  )
}


// function at the end converts like below customReact element type...



// const ReactElement = {
//   type : 'a',                      //type of tags..
//   props : {                        //props(properties) are in object type.
//       href: 'https://google.com',
//       target: '_blank',
//   },
//   children : 'Click me to visit page !'
// },


// but here , it'll not run, as custom element need a custom render also and syntax is also not correct
// because the key value pair isn't provided by react library , it is our own created...


const anotherElement = (
    
    <a href="https://google.com" target='_blank'>Visit Google </a>

)


// creating object using react library method...(using babel (behind the scene))
const reactElement = React.createElement(
  'a',                                                   //tag
  {href: 'https://google.com' , target:"_blank"},         //what to inject in that particular tag
  'Click me to visit Google!'                             //what to write in it
                                                 //another if variable to be injected
)





createRoot(document.getElementById('root')).render(

    <App />,

    //  <MyApp /> ,

    //  ReactElement,

    // anotherElement,

    // reactElement
 
)
  