import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../features/taskSlice';

const TaskForm = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(createTask(text));
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        required
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;
