import React, { useState } from 'react';
import Header from './components/Header';
import Tasks from './components/Tasks';
import Statistics from './components/Statistics';
import './style.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'مهمة 1', completed: false },
    { id: 2, text: 'مهمة 2', completed: false },
    { id: 3, text: 'مهمة 3', completed: false },
  ]);
  const [currentPage, setCurrentPage] = useState('tasks');

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'tasks' ? (
        <Tasks
          tasks={tasks}
          addTask={addTask}
          deleteTask={deleteTask}
          toggleCompleted={toggleCompleted}
        />
      ) : (
        <Statistics tasks={tasks} />
      )}
    </div>
  );
}

export default App;
