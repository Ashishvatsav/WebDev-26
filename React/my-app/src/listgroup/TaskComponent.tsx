import { useState, useRef, useEffect, useMemo } from 'react';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

const colors = ['icon-red', 'icon-yellow', 'icon-purple', 'icon-green'];

const TaskComponent = ({ task, onToggle, onDelete, onEdit }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const inputRef = useRef<HTMLInputElement>(null);

  // Generate a consistent pseudo-random color and initial based on task
  const { colorClass, initial } = useMemo(() => {
    const char = task.text.charAt(0).toUpperCase() || 'T';
    const num = String(task.id).charCodeAt(0) || 0;
    const color = colors[num % colors.length];
    return { colorClass: color, initial: char };
  }, [task.id, task.text]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim().length > 0) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    } else {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      
      {/* Top Row: Icon, Text, Checkbox */}
      <div className="task-header">
         <div className={`task-icon ${colorClass}`}>
            {initial}
         </div>
         
         <div className="task-content-main">
            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                className="task-edit-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
              />
            ) : (
              <h3 className="task-text">{task.text} 
                {task.text.toLowerCase().includes('birthday') && <span className="task-tag">✨ AI Assist</span>}
              </h3>
            )}
         </div>

         <label className="task-checkbox-wrapper">
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => onToggle(task.id)} 
            className="hidden-checkbox"
            disabled={isEditing}
          />
          <span className="styled-checkbox">
             <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
          </span>
        </label>
      </div>

      {/* Bottom Row / Details */}
      {!isEditing && (
        <div className="task-details">
          <p className="task-desc">
             {task.text.includes('meeting') ? 'Chat about the project/topic.' : 
             task.text.includes('Gym') ? 'Arms and chest day! 💪' : 
             task.text.includes('Birthday') ? "Time to celebrate!" : 
             'Standard task description here.'}
          </p>
          <div className="task-time">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
             {task.text.includes('Gym') ? '09:00am - 09:45am' : 
              task.text.includes('Birthday') ? 'All day' : 
              '08:15am - 08:30am'}
          </div>
        </div>
      )}

      {/* Action Row */}
      <div className="task-actions-row">
         <button className="action-btn edit" onClick={() => setIsEditing(!isEditing)} aria-label="Edit Task">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
         </button>
         <button className="action-btn delete" onClick={() => onDelete(task.id)} aria-label="Delete Task">
           <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
            <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
         </button>
      </div>

    </div>
  );
};

export default TaskComponent;
