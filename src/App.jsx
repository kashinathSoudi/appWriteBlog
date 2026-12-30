import { useEffect, useState } from 'react'
import {useDispatch} from "react-redux"
import './App.css'
import authservice from './appwrite/auth'
import {login,logout} from "./store/authSlice"
import { Footer, Header } from './components'
import {Outlet} from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authservice.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))
        } else {
          dispatch(logout())
        }
      })
      .catch((error) => {
        console.error('User data loading failed:', error)
        dispatch(logout())
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  return !loading ? (
    <div className='min-h-screen flex flex-col bg-cream text-ink'>
      <div className='w-full flex-1 flex flex-col'>
        <Header/>
        <main className='flex-1'>
          <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}
export default App
