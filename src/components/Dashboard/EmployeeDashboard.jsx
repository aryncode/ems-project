import React, { useContext } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {
  const [userData, setUserData] = useContext(AuthContext)

  const updateTaskStatus = (taskTitle, newStatus) => {
    const updatedData = userData.map((employee) => {
      if (employee.id === props.data.id) {
        const updatedTasks = employee.tasks.map((task) => {
          if (task.taskTitle === taskTitle) {
            // Reset all statuses
            const updatedTask = { ...task, active: false, newTask: false, completed: false, failed: false };
            
            // Set new status
            if (newStatus === 'active') updatedTask.active = true;
            if (newStatus === 'completed') updatedTask.completed = true;
            if (newStatus === 'failed') updatedTask.failed = true;
            
            return updatedTask;
          }
          return task;
        });

        // Recalculate task counts
        const taskCounts = {
          active: updatedTasks.filter(t => t.active).length,
          newTask: updatedTasks.filter(t => t.newTask).length,
          completed: updatedTasks.filter(t => t.completed).length,
          failed: updatedTasks.filter(t => t.failed).length
        };

        return { ...employee, tasks: updatedTasks, taskCounts };
      }
      return employee;
    });

    setUserData(updatedData);
    
    // Update local storage for persistence
    localStorage.setItem('employees', JSON.stringify(updatedData));
    
    // Update current logged in user data in local storage
    const currentEmployee = updatedData.find(e => e.id === props.data.id);
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: currentEmployee }));
    
    // Refresh the page to reflect changes in props.data (or we could use a state in App.jsx)
    window.location.reload();
  }

  const deleteTask = (taskTitle) => {
    const updatedData = userData.map((employee) => {
      if (employee.id === props.data.id) {
        const updatedTasks = employee.tasks.filter(task => task.taskTitle !== taskTitle);
        
        // Recalculate task counts
        const taskCounts = {
          active: updatedTasks.filter(t => t.active).length,
          newTask: updatedTasks.filter(t => t.newTask).length,
          completed: updatedTasks.filter(t => t.completed).length,
          failed: updatedTasks.filter(t => t.failed).length
        };

        return { ...employee, tasks: updatedTasks, taskCounts };
      }
      return employee;
    });

    setUserData(updatedData);
    localStorage.setItem('employees', JSON.stringify(updatedData));
    
    const currentEmployee = updatedData.find(e => e.id === props.data.id);
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: currentEmployee }));
    
    window.location.reload();
  }

  return (
    <div className='p-10 bg-background min-h-screen'>
        
        <Header changeUser={props.changeUser} data={props.data}/>
        <div className='max-w-7xl mx-auto'>
            <TaskListNumbers data={props.data} />
            <TaskList data={props.data} updateTaskStatus={updateTaskStatus} deleteTask={deleteTask} />
        </div>
    </div>
  )
}

export default EmployeeDashboard