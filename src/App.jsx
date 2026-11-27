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
        const checkAuth = async () => {
            try {
                const userData = await authService.getCurrentUser()
                if (userData) {
                    dispatch(login({ userData }))
                } else {
                    dispatch(logout())
                }
            } catch (error) {
                console.error("Auth check error:", error)
                dispatch(logout())
            } finally {
             
                setLoading(false)
            }
        }

        checkAuth()
    }, [dispatch])

    if (loading) {
        return <div>Checking authentication...</div>
    }

    return (
        <div className='min-h-screen flex flex-wrap content-between bg-white'>
            <div className='w-full block'>
                <Header />
                <main>
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default App