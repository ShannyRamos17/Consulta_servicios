import './App.css'
import { Routes, Route } from 'react-router-dom'

import Home from './pantallas/Home'
import Login from './pantallas/Login'
import Users from './pantallas/Users'
import UserDetails from './pantallas/UserDetails'
import CreateUser from './pantallas/CreateUser'

import ProtectedRoutes from './seguridad/ProtectedRoutes'

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path='/users' element={<ProtectedRoutes><Users/></ProtectedRoutes>}/>
        <Route path='/users/:id' element={<ProtectedRoutes><UserDetails/></ProtectedRoutes>}/>
        <Route path='/users/create' element={<ProtectedRoutes><CreateUser/></ProtectedRoutes>}/>
      </Routes>
    </>
  )
}

export default App
