import React, { useState } from 'react'

function SubmitEvent  ()  {
 const [name, setName] = useState ("");

 function SubmitHandle (e) {
e.preventDefault();
alert (`Form Submited! ${name}`)
 }
  return (
    <div>
      <form onSubmit={SubmitHandle}>
        <h1>Submit form Exmple</h1>
      <input type="text"
        value={name}
          placeholder='Enter your name'
          onChange={(e) => setName(e.target.value)}
      />
            <button type='submit'>Submit</button>
        </form>  
      
    </div>
  )
}

export default SubmitEvent