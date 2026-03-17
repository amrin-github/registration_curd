import { useState } from 'react'
// import './App.css'
import Loginold from './pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import 'bootstrap/dist/css/bootstrap.min.css';
import AdminRegister from './pages/AdminReg';
import { ToastContainer } from 'react-toastify';
import CustomerProfile from './pages/Profile';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ToastContainer position='top-right' autoClose={2000}/>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Loginold />} />
      <Route path="/login" element={<Loginold />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<CustomerProfile />} />
      <Route path="/adminreg" element={<AdminRegister />} />
    </Routes>
      </BrowserRouter>
    </>
  )
}

export default App