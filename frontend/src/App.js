import { useState, useEffect } from 'react';
import './App.css';
import { tasksFromDB } from './database';

function App() {
  // Load tasks from "database" or localStorage for persistence
  const [tasks, setTasks] = useState(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    return savedTasks || tasksFromDB;
  });

  const [title, setTitle] = useState('');

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = () => {
    if (title.trim() === '') return;
    setTasks([...tasks, { title: title.trim(), status: 'Pending' }]);
    setTitle('');
  };

  // Mark task as completed
  const completeTask = (index) => {
    const updated = [...tasks];
    updated[index].status = 'Completed';
    setTasks(updated);
  };

  // Delete a task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>Student Task Tracker</h2>

      <div>
        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="add" onClick={addTask}>Add</button>
      </div>

      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
          No tasks added yet!
        </p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li
              key={index}
              className={task.status === 'Completed' ? 'completed' : ''}
            >
              <span>{task.title}</span>
              <div>
                {task.status === 'Pending' && (
                  <button
                    className="complete"
                    onClick={() => completeTask(index)}
                  >
                    ✔
                  </button>
                )}
                <button className="delete" onClick={() => deleteTask(index)}>
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
