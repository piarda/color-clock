import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Clock.css'

import { format } from 'date-fns'

function App() {
  return (
    <p className="clock">{format(new Date(), 'yyyy-MM-dd HH:mm:ss')}</p>
  )
}

export default App
