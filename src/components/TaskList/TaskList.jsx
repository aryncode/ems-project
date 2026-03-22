import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data, updateTaskStatus, deleteTask }) => {
    return (
        <div id='tasklist' className='flex flex-col gap-8 w-full mt-20 pb-20'>
            <div className='flex items-center justify-between'>
                <div className='flex flex-col'>
                    <h2 className='text-3xl font-black text-slate-900'>My Assignments</h2>
                    <p className='text-slate-500 font-medium'>Manage and track your active missions</p>
                </div>
                <div className='flex gap-3'>
                    <span className='px-5 py-2 bg-white border border-slate-100 shadow-soft rounded-2xl text-xs font-black text-slate-400 uppercase tracking-widest'>Total: {data.tasks.length}</span>
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {data.tasks.map((elem, idx) => {
                    if (elem.active) {
                        return <AcceptTask key={idx} data={elem} updateTaskStatus={updateTaskStatus} />
                    }
                    if (elem.newTask) {
                        return <NewTask key={idx} data={elem} updateTaskStatus={updateTaskStatus} />
                    }
                    if (elem.completed) {
                        return <CompleteTask key={idx} data={elem} deleteTask={deleteTask} />
                    }
                    if (elem.failed) {
                        return <FailedTask key={idx} data={elem} deleteTask={deleteTask} />
                    }
                })}
            </div>
        </div>
    )
}

export default TaskList