import React, { useState } from 'react'
import bgImage from '../../assets/login-bg.png'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center bg-white relative overflow-hidden'>
        {/* Background Pattern with High Opacity (Less Transparency) */}
        <div 
            className='absolute inset-0 z-0 opacity-50'
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        ></div>

        {/* Floating Animated Gradients */}
        <div className='absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full -mr-64 -mt-64 blur-3xl animate-pulse z-1'></div>
        <div className='absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full -ml-64 -mb-64 blur-3xl animate-pulse z-1'></div>
        
        <div className='card-premium p-12 w-full max-w-md relative z-10 glass shadow-2xl border-white/40'>
            <div className='mb-10 text-center'>
                <div className='w-20 h-20 bg-gradient-to-br from-primary to-indigo-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl shadow-primary/20 rotate-3'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <h1 className='text-4xl font-black text-slate-900 mb-3 tracking-tight'>Welcome Back</h1>
                <p className='text-slate-500 font-medium'>Secure access to your workspace</p>
            </div>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col gap-6'
            >
                <div className='flex flex-col gap-2'>
                    <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Email Address</label>
                    <input 
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                    required 
                    className='input-modern bg-white/50 backdrop-blur-sm' 
                    type="email" 
                    placeholder='name@company.com' 
                    />
                </div>
                <div className='flex flex-col gap-2'>
                    <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Password</label>
                    <input
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    required 
                    className='input-modern bg-white/50 backdrop-blur-sm' 
                    type="password" 
                    placeholder='••••••••' 
                    />
                </div>
                <button className='btn-primary mt-6 w-full text-xl py-4 shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all duration-300'>
                    Log in
                </button>
            </form>
            <div className='mt-10 text-center'>
                <p className='text-sm text-slate-500 font-medium'>
                    Forgot password? <a href="#" className='text-primary font-black hover:underline underline-offset-4 decoration-2'>Contact Admin</a>
                </p>
            </div>
        </div>
    </div>
  )
}

export default Login