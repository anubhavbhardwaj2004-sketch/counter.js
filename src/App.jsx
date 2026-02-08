import React, { useState } from 'react'
import { useFormStatus } from 'react-dom'

const App = () => {
  const [a, setA] = useState(0)
  return (
    <div>
    <center><h2>Counter App</h2></center>  
   <center><img src="https://media2.giphy.com/media/gtakVlnStZUbe/giphy.gif"></img>
   </center> 
<h1><center>this is the counter = {a}</center></h1>  
<center><button onClick={() => setA(a + 1)}>Increase</button></center>
<br></br><center><button onClick={() => setA(a - 1)}>Decrease</button></center>
    </div>
  )
}

export default App
