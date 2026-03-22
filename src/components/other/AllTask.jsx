import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData,setUserData] =  useContext(AuthContext)
   const [filterDate, setFilterDate] = useState('')
   const [dateOption, setDateOption] = useState('all') // all, today, tomorrow, custom

   const getFormattedDate = (offset = 0) => {
       const date = new Date()
       date.setDate(date.getDate() + offset)
       return date.toISOString().split('T')[0]
   }

   // Update filterDate based on selected option
   React.useEffect(() => {
       if (dateOption === 'all') {
           setFilterDate('')
       } else if (dateOption === 'today') {
           setFilterDate(getFormattedDate(0))
       } else if (dateOption === 'tomorrow') {
           setFilterDate(getFormattedDate(1))
       }
   }, [dateOption])

   const getFilteredCounts = (tasks, date) => {
       if (!date) return null; // Use original taskCounts if no date selected
       
       return {
           newTask: tasks.filter(t => t.taskDate === date && t.newTask).length,
           active: tasks.filter(t => t.taskDate === date && t.active).length,
           completed: tasks.filter(t => t.taskDate === date && t.completed).length,
           failed: tasks.filter(t => t.taskDate === date && t.failed).length
       }
   }

   
  return (
    <div className='card-premium p-10 bg-surface relative overflow-hidden'>
        <div className='absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl'></div>
        <div className='absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -ml-32 -mb-32 blur-3xl'></div>
        
        <div className='mb-10 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6'>
            <div>
                <h2 className='text-3xl font-black text-slate-900'>Employee Overview</h2>
                <p className='text-slate-500 font-medium'>Real-time task distribution and progress tracking</p>
            </div>
            
            <div className='flex flex-col gap-2'>
                <label className='text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1'>Filter by Date</label>
                <div className='flex items-center gap-3'>
                    <div className='flex flex-col gap-2'>
                        <div className='relative'>
                            <select 
                                value={dateOption}
                                onChange={(e) => setDateOption(e.target.value)}
                                className='input-modern !py-2 !px-4 !text-sm appearance-none focus:bg-white transition-all pr-10 min-w-[150px]'
                            >
                                <option value="all">All Time</option>
                                <option value="today">Today</option>
                                <option value="tomorrow">Tomorrow</option>
                                <option value="custom">Select Date</option>
                            </select>
                            <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400'>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        {dateOption === 'custom' && (
                            <input 
                                type="date" 
                                value={filterDate}
                                onChange={(e) => setFilterDate(e.target.value)}
                                className='input-modern !py-2 !px-4 !text-sm focus:bg-white transition-all min-w-[180px] animate-in fade-in slide-in-from-top-2 duration-300'
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
        
        <div className='overflow-x-auto relative z-10'>
            <div className='min-w-[900px]'>
                <div className='bg-slate-50/50 backdrop-blur-sm border border-slate-100 mb-6 py-5 px-8 flex justify-between rounded-2xl'>
                    <h2 className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] w-1/5'>Employee</h2>
                    <h3 className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] w-1/5 text-center'>New Tasks</h3>
                    <h5 className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] w-1/5 text-center'>Active</h5>
                    <h5 className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] w-1/5 text-center'>Completed</h5>
                    <h5 className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] w-1/5 text-center'>Failed</h5>
                </div>
                <div className='space-y-4'>
                {userData.map(function(elem,idx){
                    const counts = getFilteredCounts(elem.tasks, filterDate) || elem.taskCounts

                    return (
                        <div key={idx} className='group bg-surface border border-slate-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 mb-2 py-5 px-8 flex justify-between rounded-2xl items-center'>
                            <div className='w-1/5 flex items-center gap-3'>
                                <div className='w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-indigo-100 flex items-center justify-center text-primary font-bold border border-primary/10'>
                                    {elem.firstName.charAt(0)}
                                </div>
                                <h2 className='text-lg font-bold text-slate-800 group-hover:text-primary transition-colors'>{elem.firstName}</h2>
                            </div>
                            <div className='w-1/5 flex justify-center'>
                                <span className='px-4 py-1.5 bg-blue-50 text-blue-600 text-sm font-black rounded-xl border border-blue-100/50 min-w-[50px] text-center shadow-sm'>
                                    {counts.newTask}
                                </span>
                            </div>
                            <div className='w-1/5 flex justify-center'>
                                <span className='px-4 py-1.5 bg-amber-50 text-amber-600 text-sm font-black rounded-xl border border-amber-100/50 min-w-[50px] text-center shadow-sm'>
                                    {counts.active}
                                </span>
                            </div>
                            <div className='w-1/5 flex justify-center'>
                                <span className='px-4 py-1.5 bg-emerald-50 text-emerald-600 text-sm font-black rounded-xl border border-emerald-100/50 min-w-[50px] text-center shadow-sm'>
                                    {counts.completed}
                                </span>
                            </div>
                            <div className='w-1/5 flex justify-center'>
                                <span className='px-4 py-1.5 bg-rose-50 text-rose-600 text-sm font-black rounded-xl border border-rose-100/50 min-w-[50px] text-center shadow-sm'>
                                    {counts.failed}
                                </span>
                            </div>
                        </div>
                    )
                })}
                </div>
            </div>
        </div>
    </div>
  )
}

export default AllTask