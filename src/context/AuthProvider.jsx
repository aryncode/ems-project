import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    // To reset data, uncomment the line below once and refresh the page
    // localStorage.clear()

    const [userData, setUserData] = useState(null)

    useEffect(() => {
        const existingEmployees = localStorage.getItem('employees')
        if (!existingEmployees) {
            setLocalStorage()
        }
        const { employees } = getLocalStorage()
        setUserData(employees)
    }, [])
    
    

    return (
        <div>
            <AuthContext.Provider value={[userData,setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider