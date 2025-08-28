import React from "react";

export default function TaskList({ tasks, onToggle, onDelete }) {
    return (
        <ul className="space-y-2">
            {tasks.map(task => (
                <li
                  key={task.id}
                  className="flex items-center justify-between bg-white p-3 rounded shadow">
                
                <div className="flex items-center gap-3">
                    <input 
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => onToggle(task.id, { completed: !task.completed })}
                    />
                    <span className={task.completed ? 'line-through text-gray-900' : ''}>
                        {task.title}
                    </span>
                </div>
                <button 
                  onClick={() => onDelete(task.id)}
                  className="text-red-500 hover:text-red-700"
                  >
                Delete
                </button>
                </li>
            ))}
        </ul>
    )
}