import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './Pages/Header'
import Users from './Pages/Users'
import AddUsers from './Pages/AddUsers'

function App() {
  return (
   <Routes>
    <Route path='/' element={<Header/>}>
      <Route path='/users' element={<Users/>}/>
      <Route path='/addusers' element={<AddUsers/>}/>

    </Route>
   </Routes>
  )
}

export default App