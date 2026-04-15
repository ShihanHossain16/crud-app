import React from 'react'
import Navbar from './shared/Navbar'
import Home from './pages/Home'

function App() {
  return (
    <div className='container max-w-9xl mx-auto'>
      <Navbar/>
      <Home/>
    </div>
  )
}

export default App