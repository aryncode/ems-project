import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {

  const [username, setUsername] = useState('')

  if(!props.data){
    if(username !== 'Admin') setUsername('Admin')
  }else{
    if(username !== props.data.firstName) setUsername(props.data.firstName)
  }

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
  }

  const handleRefresh = () => {
    setLocalStorage()
    window.location.reload()
  }

  
  const getGreeting = () => {
    if (!props.data) return 'Salaam Saab!,'
    
    const greetings = {
      'Aryan': "What's up real boss,",
      'Anoushka': "Hello,",
      'Lakshya': "Good to see you,",
      'Kislaya': "Hey,",
      'Ron': "Greetings,"
    }
    
    return greetings[props.data.firstName] || 'Welcome back,'
  }

  return (
    <div className='flex items-center justify-between mb-12 max-w-7xl mx-auto bg-surface/50 backdrop-blur-md p-6 rounded-3xl border border-slate-100 shadow-soft'>
        <div className='flex flex-col'>
            <span className='text-slate-500 font-medium tracking-tight'>
                {getGreeting()}
            </span>
            <h1 className='text-4xl font-black text-slate-900 flex items-center gap-3'>
                {username} <span className='text-3xl'>👋</span>
            </h1>
        </div>
        <div className='flex items-center gap-4'>
            <button 
                onClick={handleRefresh}
                className='p-3 bg-primary/5 text-primary rounded-2xl border border-primary/10 hover:bg-primary/10 hover:shadow-md active:scale-95 transition-all'
                title="Refresh Data from File"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 4v6h-6" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
            </button>
            <button 
                onClick={logOutUser} 
                className='px-6 py-3 bg-rose-50 text-rose-600 font-bold rounded-2xl hover:bg-rose-100 hover:shadow-md hover:shadow-rose-100 active:scale-95 transition-all flex items-center gap-2 border border-rose-100'
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Log Out
            </button>
        </div>
    </div>
  )
}

export default Header