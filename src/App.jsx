import React from 'react'
import ShowMesg from './EventHandling/ShowMesg.jsx'
import MultipleUseState from './EventHandling/MultipleUseState.jsx'
import HandleInpu from './EventHandling/HandleInput.jsx'
import SubmitEvent from './EventHandling/SubmitEvent.jsx'

const App = () => {
  return (
    <div>
      <ShowMesg />

      <MultipleUseState />

      <HandleInpu />

      <SubmitEvent />
    </div>
  )
}

export default App