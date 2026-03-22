import React from 'react'

const FailedTask = ({data, deleteTask}) => {
  return (
    <div className='card-premium p-8 border-t-4 border-t-rose-500 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-500 opacity-90 relative'>
            <button 
                onClick={() => deleteTask(data.taskTitle)}
                className='absolute top-4 right-4 p-2 bg-rose-50 text-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-100 active:scale-90 z-20'
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <div>
                <div className='flex justify-between items-start mb-6'>
                    <span className='px-4 py-1.5 bg-rose-50 text-rose-600 text-[10px] font-black rounded-xl uppercase tracking-[0.2em] border border-rose-100/50 shadow-sm'>{data.category}</span>
                    <span className='text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {data.taskDate}
                    </span>
                </div>
                <h2 className='text-2xl font-black text-slate-900 mb-3 leading-tight flex items-center gap-3'>
                    {data.taskTitle}
                    <div className='p-1 bg-rose-100 rounded-full'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                </h2>
                <p className='text-sm text-slate-500 font-medium leading-relaxed line-clamp-4'>
                    {data.taskDescription}
                </p>
            </div>
            <div className='mt-10'>
                <div className='w-full py-3 bg-rose-50 text-rose-600 text-xs font-black uppercase tracking-[0.2em] rounded-2xl text-center border border-rose-100/50 shadow-sm'>
                    Mission Terminated
                </div>
            </div>
        </div>
  )
}

export default FailedTask