import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DebatePage from './pages/DebatePage'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LoginPage from './pages/Login'
import RegisterPage from './pages/SignUp'
import ProtectedRoute from './component/ProtectedRoute'
import { useDispatch } from 'react-redux'
import { checkAuth } from './redux/authSlice'
import { useEffect } from 'react'
import Roompage from './pages/Roompage'

function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth()); // checks httpOnly cookie on load
  }, []);

  return (
    <div  className='App h-screen w-screen '>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/debate" element={<ProtectedRoute><DebatePage/></ProtectedRoute>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/room/:roomId" element={<ProtectedRoute><Roompage/></ProtectedRoute>}/>
      
      </Routes>
    </div>
  )
}

export default App
