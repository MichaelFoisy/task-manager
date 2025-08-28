import React, { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
//import './App.css'

const API_URL = 'http://localhost:5000/tasks'

export default function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch task on load
  useEffect(() => {
    fetch(API_URL)
    .then(res => res.json())
    .then(data => setTasks(data));
  }, []);

  const addTask = async(title) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const newTask = await res.json();
    setTasks([...tasks, newTask]);
  };
  
  const updateTask = async(id, updates) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const updatedTask = await res.json();
    setTasks(tasks.map(t => t.id === id ? updatedTask : t));
  };

  const deleteTask = async(id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE'});
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <>
    <div className="min-h-screen bg-gray-600 p-4">
      <h1 className="text-3xl font-bold text-center mb-4">📝 Task Manager</h1>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={updateTask} onDelete={deleteTask} />
    </div> 
    </>
  )
}

