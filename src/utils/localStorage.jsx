
const employees = [
    {
        "id": 1,
        "firstName": "Aryan",
        "email": "aryan@me.com",
        "password": "123",
        "taskCounts": {
            "active": 2,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Mobile App Prototyping",
                "taskDescription": "Create high-fidelity mockups for the new mobile dashboard",
                "taskDate": "2026-03-25",
                "category": "UI/UX" 
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Project Review Meeting",
                "taskDescription": "Coordinate with the team for the Q1 project milestone review",
                "taskDate": "2026-03-26",
                "category": "Management"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Security Audit",
                "taskDescription": "Perform a comprehensive security scan of the production server",
                "taskDate": "2026-03-27",
                "category": "Cybersecurity"
            }
        ]
    },
    {
        "id": 2,
        "firstName": "Anoushka",
        "email": "anoushka@me.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "API Integration",
                "taskDescription": "Connect the frontend with the newly deployed payment gateway API",
                "taskDate": "2026-03-28",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "User Feedback Analysis",
                "taskDescription": "Synthesize results from the latest round of user usability testing",
                "taskDate": "2026-03-24",
                "category": "Research"
            }
        ]
    },
    {
        "id": 3,
        "firstName": "Lakshya",
        "email": "lakshay@me.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Content Strategy",
                "taskDescription": "Develop a social media content calendar for the next quarter",
                "taskDate": "2026-03-30",
                "category": "Marketing"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Video Editing",
                "taskDescription": "Finalize the promotional video for the product launch",
                "taskDate": "2026-03-23",
                "category": "Creative"
            }
        ]
    },
    {
        "id": 4,
        "firstName": "Kislaya",
        "email": "kislaya@me.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Cloud Infrastructure",
                "taskDescription": "Migrate legacy databases to the new AWS instance",
                "taskDate": "2026-03-29",
                "category": "DevOps"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "System Performance Report",
                "taskDescription": "Generate monthly report on system uptime and server load",
                "taskDate": "2026-03-22",
                "category": "IT Support"
            }
        ]
    },
    {
        "id": 5,
        "firstName": "Ron",
        "email": "ron@me.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Client Onboarding",
                "taskDescription": "Conduct a training session for the new enterprise client",
                "taskDate": "2026-03-31",
                "category": "Customer Success"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Budget Planning",
                "taskDescription": "Assist in drafting the departmental budget for the fiscal year",
                "taskDate": "2026-03-20",
                "category": "Finance"
            }
        ]
    }
];


const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
}];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin}
}
