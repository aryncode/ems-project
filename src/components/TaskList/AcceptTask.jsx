import React from 'react'

const AcceptTask = ({data, updateTaskStatus}) => {
    return (
    <div className='card-premium p-8 border-t-4 border-t-amber-500 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-500'>
            <div>
                <div className='flex justify-between items-start mb-6'>
                    <span className='px-4 py-1.5 bg-amber-50 text-amber-600 text-[10px] font-black rounded-xl uppercase tracking-[0.2em] border border-amber-100/50 shadow-sm'>{data.category}</span>
                    <span className='text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100'>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {data.taskDate}
                    </span>
                </div>
                <h2 className='text-2xl font-black text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors'>{data.taskTitle}</h2>
                <p className='text-sm text-slate-500 font-medium leading-relaxed line-clamp-4'>
                    {data.taskDescription}
                </p>
            </div>
            <div className='flex gap-4 mt-10'>
                <button 
                    onClick={() => updateTaskStatus(data.taskTitle, 'completed')}
                    className='flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-emerald-200 active:scale-95'
                >
                    Complete
                </button>
                <button 
                    onClick={() => updateTaskStatus(data.taskTitle, 'failed')}
                    className='flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-rose-200 active:scale-95'
                >
                    Fail
                </button>
            </div>
        </div>
  )
}

export default AcceptTask