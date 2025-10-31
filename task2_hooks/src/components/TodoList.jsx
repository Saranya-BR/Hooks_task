import React, { useContext, useEffect } from "react";
import { TodoContext } from "./TodoContext";

function TodoList() {
  const { todos, setTodos } = useContext(TodoContext);

  // Log whenever todos update
  useEffect(() => {
    console.log("Todos updated:", todos);
  }, [todos]);

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">No tasks yet! Add something 😊</p>
      ) : (
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              <span>{todo}</span>
              <button onClick={() => deleteTodo(index)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
