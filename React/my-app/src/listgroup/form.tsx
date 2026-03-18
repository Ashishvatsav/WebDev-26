import React, { useState } from 'react';
import Button from './button';

interface Props {
  onAddTask: (text: string) => void;
}

const Form = ({ onAddTask }: Props) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim());
      setTaskText('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="task-input" 
        placeholder="What needs to be done?" 
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <Button type="submit" color="primary">Add Task</Button>
    </form>
  );
};

export default Form;
