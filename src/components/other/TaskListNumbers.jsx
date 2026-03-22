import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10'>
        
        <div className='card-premium p-8 group hover:scale-[1.02] transition-all duration-500 overflow-hidden relative'>
            <div className='absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-8 -mt-8 group-hover:bg-blue-500/10 transition-colors'></div>
            <div className='flex items-center justify-between mb-4 relative z-10'>
                <h3 className='text-xs font-black uppercase tracking-[0.2em] text-slate-400'>New Tasks</h3>
                <span className='p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/50 shadow-sm group-hover:rotate-12 transition-transform'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                </span>
            </div>
            <h2 className='text-5xl font-black text-slate-900 relative z-10'>{data.taskCounts.newTask}</h2>
        </div>

        <div className='card-premium p-8 group hover:scale-[1.02] transition-all duration-500 overflow-hidden relative'>
            <div className='absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full -mr-8 -mt-8 group-hover:bg-amber-500/10 transition-colors'></div>
            <div className='flex items-center justify-between mb-4 relative z-10'>
                <h3 className='text-xs font-black uppercase tracking-[0.2em] text-slate-400'>Accepted</h3>
                <span className='p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100/50 shadow-sm group-hover:rotate-12 transition-transform'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </span>
            </div>
            <h2 className='text-5xl font-black text-slate-900 relative z-10'>{data.taskCounts.active}</h2>
        </div>

        <div className='card-premium p-8 group hover:scale-[1.02] transition-all duration-500 overflow-hidden relative'>
            <div className='absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full -mr-8 -mt-8 group-hover:bg-emerald-500/10 transition-colors'></div>
            <div className='flex items-center justify-between mb-4 relative z-10'>
                <h3 className='text-xs font-black uppercase tracking-[0.2em] text-slate-400'>Completed</h3>
                <span className='p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/50 shadow-sm group-hover:rotate-12 transition-transform'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </span>
            </div>
            <h2 className='text-5xl font-black text-slate-900 relative z-10'>{data.taskCounts.completed}</h2>
        </div>

        <div className='card-premium p-8 group hover:scale-[1.02] transition-all duration-500 overflow-hidden relative'>
            <div className='absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full -mr-8 -mt-8 group-hover:bg-rose-500/10 transition-colors'></div>
            <div className='flex items-center justify-between mb-4 relative z-10'>
                <h3 className='text-xs font-black uppercase tracking-[0.2em] text-slate-400'>Failed</h3>
                <span className='p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/50 shadow-sm group-hover:rotate-12 transition-transform'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </span>
            </div>
            <h2 className='text-5xl font-black text-slate-900 relative z-10'>{data.taskCounts.failed}</h2>
        </div>
    </div>
  )
}

export default TaskListNumbers