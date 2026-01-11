import { useState } from 'react';
import './App.css';
import { tasksFromDB } from './database'; // simulate MySQL fetch

function App() {
  const [tasks, setTasks] = useState(tasksFromDB);
  const [title, setTitle] = useState('');

  const addTask = () => {
    if (title === '') return;
    setTasks([...tasks, { title, status: 'Pending' }]);
    setTitle('');
  };

  const completeTask = (index) => {
    const updated = [...tasks];
    updated[index].status = 'Completed';
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>Student Task Tracker</h2>

      <input
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task.title} - {task.status}
            <button onClick={() => completeTask(index)}>✔</button>
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
