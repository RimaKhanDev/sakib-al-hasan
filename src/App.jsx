
import './App.css'
import {Routes,Route } from 'react-router-dom'
import Home from './components/pages/Home'

function App() {
 

  return (
   <>
  <Routes>
    <Route path='/' element={<Rootlayout />}>
      <Route index element={<Home/>} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route path='*' element={<Notfound />} />
    </Route>
  </Routes>
   </>
  )
}

export default App
