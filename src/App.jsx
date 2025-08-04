import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'                // Imports global styles
import './Clock.css'              // Imports custom clock display styles
import { format } from 'date-fns' // Imports the function to formate the current date and time

// Function to define main App component
function App() {
  return (
    <p className="clock">{format(new Date(), 'yyyy-MM-dd HH:mm:ss')}</p>
  )
}
// Returns a paragraph element with the clock's class
// The current date and time is displayed within the element

export default App  // Exports the App component
