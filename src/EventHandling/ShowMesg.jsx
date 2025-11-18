import React, { useState } from 'react'

function ShowMesg  () {
    function ShoMsg () {
        alert ("Button was Clicked")
    }
  return (
    <div>
    <button onClick={ShoMsg}>Clik me</button>
    </div>
  )
}

function ChangeMsg () {
  const [message, setMessage] = useState("Hello");

return (
  <div>
    <h2>{message}</h2>
    <button onClick={() => setMessage("Button was clicked")}>changeMsg</button>
  </div>
)
}
export default ShowMesg