import { useState, useEffect } from 'react';
import './App.css';
import Form from './listgroup/form';
import TaskComponent, { type Task } from './listgroup/TaskComponent';
import Alert from './listgroup/alert';

type FilterType = 'all' | 'active' | 'completed';

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [
      { id: 1, text: 'Daily meeting', completed: false },
      { id: 2, text: 'Mommy Birthday', completed: false },
      { id: 3, text: 'Gym - Upper Body', completed: false }
    ];
  });
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text: string) => {
    if (tasks.some(t => t.text.toLowerCase() === text.toLowerCase())) {
      setAlertMessage('This task already exists!');
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setAlertMessage(null);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id: number, newText: string) => {
    if (tasks.some(t => t.id !== id && t.text.toLowerCase() === newText.toLowerCase())) {
      setAlertMessage('A task with this exact text already exists!');
      return;
    }
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
    setAlertMessage(null);
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="app-container">
      <div className="todo-wrapper">
        
        {/* Mock Calendar Header to match Dribbble */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: '#111827' }}>June <span style={{fontSize: '1rem', color: '#9ca3af'}}>▼</span></h1>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontWeight: 500 }}>2025</p>
        </div>

        <header className="todo-header">
          <h1>To-do list</h1>
          <div className="task-stats">
            <span className="stat-pill">{activeCount} Pending</span>
            <span className="stat-pill">{completedCount} Done</span>
          </div>
        </header>

        {alertMessage && (
          <Alert onClose={() => setAlertMessage(null)}>
            {alertMessage}
          </Alert>
        )}

        {tasks.length > 0 && (
          <div className="filter-controls">
            <div className="filter-tabs">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
              >
                Pending
              </button>
              <button 
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Done
              </button>
            </div>
          </div>
        )}

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="empty-icon">
                <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p>No tasks yet. Add one below!</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>No {filter} tasks found.</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskComponent 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask} 
                onEdit={editTask}
              />
            ))
          )}
        </div>

        {/* Floating Add Task Form Area */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(to top, var(--bg-app) 70%, transparent)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {completedCount > 0 && filter !== 'active' && (
              <div style={{textAlign: 'center', marginBottom: '8px'}}>
                 <button className="clear-btn" onClick={clearCompleted}>
                   Clear {completedCount} completed
                 </button>
              </div>
            )}
            <Form onAddTask={addTask} />
        </div>

      </div>
    </div>
  );
}

export default App;
