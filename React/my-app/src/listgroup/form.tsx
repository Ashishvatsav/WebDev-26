import React, { useState } from 'react';
import '../App.css';

interface Props {
  onAddTask: (text: string) => void;
}

const Form = ({ onAddTask }: Props) => {
  const [taskText, setTaskText] = useState('');
  const [taskDesc, setTaskDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim());
      setTaskText('');
      setTaskDesc('');
    }
  };

  return (
    <div className="bottom-sheet">
      <div className="drag-handle"></div>
      
      <div className="sheet-tabs">
        <button className="sheet-tab active">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          Task
        </button>
        <button className="sheet-tab">
           <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
          List
        </button>
        <button className="sheet-tab">
           <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
          Voice
        </button>
      </div>

      <form className="sheet-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="sheet-label">Task title</label>
          <input 
            type="text" 
            className="sheet-input primary-input" 
            placeholder="I want to..." 
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label className="sheet-label">Task description</label>
          <input 
            type="text" 
            className="sheet-input" 
            placeholder="Description (optional)" 
            value={taskDesc}
            onChange={(e) => setTaskDesc(e.target.value)}
          />
        </div>

        <div className="sheet-attributes">
          <button type="button" className="attr-pill">Inbox</button>
          <button type="button" className="attr-pill">Due date</button>
          <button type="button" className="attr-pill">Assignee</button>
          <button type="button" className="attr-pill">Label</button>
          <button type="button" className="attr-pill">Priority</button>
        </div>

        <button type="submit" className="sheet-create-btn">Create</button>
      </form>
    </div>
  );
};

export default Form;
