import React from 'react';

const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
  const { id, text, completed } = todo;

  return (
    <li className="todo-item">
      <span
        style={{
          textDecoration: completed ? 'line-through' : 'none',
          color: completed ? 'gray' : 'black',
        }}
        onClick={() => toggleTodo(id)}
      >
        {text}
      </span>
      <button onClick={() => deleteTodo(id)}>❌</button>
      <span
  className={completed ? 'completed' : ''}
  onClick={() => toggleTodo(id)}
>
  {text}
</span>
    </li>
    
  );
};

export default TodoItem;