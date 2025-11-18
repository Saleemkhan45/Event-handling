import React, { useState } from 'react'

function HandleInput ()  {
    const [email, setEmail] = useState("");
  return (
    <div>
     <h4>Enter your Email</h4>
        <input type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='Enter your email'
          
        />
         <p>You type: {email}</p>
    </div>
  )
}

export default HandleInput