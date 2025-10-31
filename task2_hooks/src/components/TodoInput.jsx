import React, { useState, useContext } from "react";
import { TodoContext } from "./TodoContext";

function TodoInput() {
  const [task, setTask] = useState("");
  const { todos, setTodos } = useContext(TodoContext);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Enter a new task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoInput;
