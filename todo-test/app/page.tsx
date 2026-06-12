"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  title: string;
  isDone: boolean;
};

const URL = "http://localhost:8000";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch(URL + "/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  async function addTodo() {
    if (title === "") return;

    const res = await fetch(URL + "/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title }),
    });
    const newTodo = await res.json();

    setTodos([...todos, newTodo]);
    setTitle("");
  }

  async function toggleTodo(id: string) {
    await fetch(URL + "/todos/" + id, { method: "PUT" });

    const newTodos = todos.map((t) => {
      if (t.id === id) {
        return { ...t, isDone: !t.isDone };
      }
      return t;
    });
    setTodos(newTodos);
  }

  //delete
  async function deleteTodo(id: string) {
    await fetch(URL + "/todos/" + id, { method: "DELETE" });
    setTodos(todos.filter((t) => t.id !== id));
  }

  let shownTodos = todos;
  if (filter === "active") {
    shownTodos = todos.filter((t) => t.isDone === false);
  }
  if (filter === "completed") {
    shownTodos = todos.filter((t) => t.isDone === true);
  }

  return (
    <div className="main-container">
      <h3>To-Do List</h3>

      <div className="input-container">
        <input
          type="text"
          placeholder="Add new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
        />
        <button onClick={addTodo}>add</button>
      </div>

      <div className="filter-container">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Complated
        </button>
      </div>

      <ul>
        {shownTodos.map((todo) => (
          <li key={todo.id}>
            <div className="todo-item">
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => toggleTodo(todo.id)}
              />
              <span
                style={{
                  textDecoration: todo.isDone ? "line-through" : "none",
                }}
              >
                {todo.title}
              </span>
            </div>
            <button onClick={() => deleteTodo(todo.id)}>delete</button>
          </li>
        ))}
      </ul>

      {shownTodos.length === 0 && (
        <p className="empty-message">No task's yet. Add task</p>
      )}
    </div>
  );
}
