# 🚀 Premium Employee Management System (EMS)

A high-performance, visually stunning Employee Management System built with **React**, **Tailwind CSS**, and **Vite**. This application features a dual-dashboard interface for Administrators and Employees, focusing on task management, real-time progress tracking, and a premium user experience.

---

## 🎨 **UI/UX Highlights**
- **Modern Aesthetic**: A colorful, premium look with a focus on high-quality typography and vibrant accents.
- **Glassmorphism**: Elegant semi-transparent panels with backdrop-blur effects for a futuristic feel.
- **Interactive Elements**: Smooth hover transitions, animated floating gradients, and custom background patterns.
- **Responsive Design**: Fully optimized for seamless use across desktops, tablets, and mobile devices.
- **Custom Backgrounds**: A unique, high-visibility doodle pattern on the login screen for a bold first impression.

---

## 🛠️ **Tech Stack**
- **Frontend**: [React.js](https://reactjs.org/) (Functional Components, Hooks)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom config, utility-first classes)
- **Build Tool**: [Vite](https://vitejs.dev/) (Ultra-fast development and bundling)
- **State Management**: [React Context API](https://reactjs.org/docs/context.html) (Global data flow)
- **Persistence**: [LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) (In-browser data storage)

---

## ✨ **Key Features**

### 🔐 **Authentication System**
- **Dual Login**: Separate login logic for Admin and Employees.
- **Session Persistence**: Stay logged in even after refreshing the page.
- **Secure Look**: Sleek, glassmorphism-based login card with animated corner glows.

### 👑 **Admin Dashboard**
- **Task Creation**: Assign missions with title, description, category, and smart date selection.
- **Smart Deadlines**: Quickly assign tasks for **Today**, **Tomorrow**, or a **Custom Date**.
- **Employee Overview**: A high-level table view monitoring all employees' performance.
- **Real-time Filtering**: Filter employee task counts (New, Active, Completed, Failed) by specific dates.
- **Global Sync**: A dedicated "Sync" button to instantly refresh data from the codebase file.

### 👤 **Employee Dashboard**
- **Task Management**: Manage assigned missions across different states (New, Active, Completed, Failed).
- **Interactive Cards**: Accept new tasks, mark them as completed, or flag them as failed.
- **Clean Slate**: Ability to permanently remove (close) completed or failed tasks from the view.
- **Performance Stats**: Visual summary cards showing personal task counts at a glance.

---

## 📂 **Project Structure**
```text
src/
├── assets/             # Images and icons
├── components/         # Reusable UI components
│   ├── Auth/           # Login & Security
│   ├── Dashboard/      # Admin & Employee layouts
│   ├── TaskList/       # Individual task card variants
│   └── other/          # Header, stats, and overview tables
├── context/            # Global state (AuthProvider)
├── utils/              # Mock data & LocalStorage helpers
├── App.jsx             # Root component & Routing logic
└── index.css           # Global styles & Tailwind directives
```

---

## 🚀 **Getting Started**

### **Prerequisites**
- [Node.js](https://nodejs.org/) (v14.0.0 or higher)
- npm or yarn

### **Installation**
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd ems-project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

---

## 📝 **Data Customization**
To change initial employees, admin credentials, or starting tasks, edit the `src/utils/localStorage.jsx` file. Use the **Refresh Icon** in the dashboard header to sync your file changes into the browser instantly.

---

## 🤝 **Contributing**
Feel free to fork this project, submit PRs, or report issues. We're always looking to improve the "premium" feel!

---

*Developed with ❤️ by [Aryan Aggrawal](https://github.com/aryanaggrawal)*
