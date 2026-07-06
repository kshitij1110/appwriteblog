import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'

import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { Footer, Header } from './components'
import { Outlet } from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  return !loading ? (
    <div className='min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 selection:bg-violet-500 selection:text-white'>
      <div className='w-full flex-grow flex flex-col'>
        <Header />
        <main className='flex-grow animate-fade-in'>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
