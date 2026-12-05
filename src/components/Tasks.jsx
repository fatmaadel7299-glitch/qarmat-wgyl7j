import React, { useState } from 'react';

function Tasks({ tasks, addTask, deleteTask, toggleCompleted }) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({ id: tasks.length + 1, text: newTask, completed: false });
    setNewTask('');
  };

  return (
    <div>
      <h2>المهام</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="أضف مهمة جديدة"
        />
        <button type="submit">أضف</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleCompleted(task.id)}
            />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)}>حذف</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
