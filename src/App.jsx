
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import Header from './components/Header'
import WatchlistFooter from './components/WatchlistFooter'
import PageNotFound from './pages/PageNotFound'
import Login from './components/Login'
import Dashboard from './pages/Dashboard'
import { useState, useEffect } from 'react';
function App() {
   const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  

  return (
    <>
    <Header user={user} setUser={setUser} />
      <Routes>
        <Route path='/' element={<LandingPage />}/>
        <Route path='/login' element={<Login setUser={setUser} />}/>
        <Route path='/dashboard' element={<Dashboard user={user}/>} />
        
        <Route path='*' element={<PageNotFound />} />
      </Routes>
     
    </>
  )
}

export default App
