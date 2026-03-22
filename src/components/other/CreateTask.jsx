import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [dateOption, setDateOption] = useState('today') // today, tomorrow, custom
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const getFormattedDate = (offset = 0) => {
        const date = new Date()
        date.setDate(date.getDate() + offset)
        return date.toISOString().split('T')[0]
    }

    // Initialize date on component mount or when dateOption changes
    React.useEffect(() => {
        if (dateOption === 'today') {
            setTaskDate(getFormattedDate(0))
        } else if (dateOption === 'tomorrow') {
            setTaskDate(getFormattedDate(1))
        }
    }, [dateOption])

    const submitHandler = (e) => {
        e.preventDefault()

        const newTaskObj = { 
            taskTitle, 
            taskDescription, 
            taskDate, 
            category, 
            active: false, 
            newTask: true, 
            failed: false, 
            completed: false 
        }

        const data = [...userData]

        data.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTaskObj)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        
        setUserData(data)
        localStorage.setItem('employees', JSON.stringify(data))

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate(getFormattedDate(0))
        setDateOption('today')
        setTaskDescription('')
    }

    return (
        <div className='card-premium p-10 bg-surface relative overflow-hidden'>
            <div className='absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -ml-32 -mt-32 blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full -mr-32 -mb-32 blur-3xl'></div>
            
            <div className='mb-10 relative z-10'>
                <h2 className='text-3xl font-black text-slate-900'>Create New Task</h2>
                <p className='text-slate-500 font-medium'>Assign a new mission to your team members</p>
            </div>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10'
            >
                <div className='space-y-6'>
                    <div className='space-y-2'>
                        <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Task Title</label>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='input-modern focus:bg-white transition-all' 
                            type="text" 
                            placeholder='e.g., Update UI Design'
                            required
                        />
                    </div>
                    <div className='grid grid-cols-2 gap-6'>
                        <div className='space-y-2'>
                            <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Due Date</label>
                            <div className='flex flex-col gap-2'>
                                <div className='relative'>
                                    <select 
                                        value={dateOption}
                                        onChange={(e) => setDateOption(e.target.value)}
                                        className='input-modern appearance-none focus:bg-white transition-all pr-10'
                                    >
                                        <option value="today">Today</option>
                                        <option value="tomorrow">Tomorrow</option>
                                        <option value="custom">Select Date</option>
                                    </select>
                                    <div className='absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400'>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                                {dateOption === 'custom' && (
                                    <input
                                        value={taskDate}
                                        onChange={(e) => {
                                            setTaskDate(e.target.value)
                                        }}
                                        className='input-modern focus:bg-white transition-all animate-in fade-in slide-in-from-top-2 duration-300' 
                                        type="date" 
                                        required
                                    />
                                )}
                            </div>
                        </div>
                        <div className='space-y-2'>
                            <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Category</label>
                            <input
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value)
                                }}
                                className='input-modern focus:bg-white transition-all' 
                                type="text" 
                                placeholder='e.g., Design' 
                                required
                            />
                        </div>
                    </div>
                    <div className='space-y-2'>
                        <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Assign To</label>
                        <div className='relative'>
                            <select 
                                value={asignTo}
                                onChange={(e) => setAsignTo(e.target.value)}
                                className='input-modern appearance-none focus:bg-white transition-all pr-10'
                                required
                            >
                                <option value="" disabled>Select Employee</option>
                                {userData.map((employee, idx) => (
                                    <option key={idx} value={employee.firstName}>{employee.firstName}</option>
                                ))}
                            </select>
                            <div className='absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400'>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col space-y-6'>
                    <div className='flex-1 space-y-2'>
                        <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-1'>Description</label>
                        <textarea 
                            value={taskDescription}
                            onChange={(e) => {
                                setTaskDescription(e.target.value)
                            }} 
                            className='input-modern h-full min-h-[180px] resize-none focus:bg-white transition-all' 
                            placeholder='Detailed task description...'
                            required
                        ></textarea>
                    </div>
                    <button className='btn-primary w-full py-4 text-xl shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all duration-300'>
                        Assign Task
                    </button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask