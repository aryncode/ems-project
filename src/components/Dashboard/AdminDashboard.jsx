import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
    return (
        <div className='min-h-screen w-full p-10 bg-background'>
            <Header changeUser={props.changeUser} />
            <div className='max-w-7xl mx-auto space-y-10'>
                <CreateTask />
                <AllTask />
            </div>
        </div>
    )
}

export default AdminDashboard