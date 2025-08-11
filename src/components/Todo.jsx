import React, { useState } from "react";
import "./todo.css";
import { FaSearch, FaEdit, FaTimes, FaCheck } from "react-icons/fa";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, newTodo.trim()]);
    setNewTodo("");
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(todos[index]);
  };

  const saveEdit = (index) => {
    if (editValue.trim() === "") return;
    const updated = [...todos];
    updated[index] = editValue.trim();
    setTodos(updated);
    setEditIndex(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditValue("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setTodos([]);
  };

  const filteredTodos = todos.filter((todo) =>
    todo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="todo-page">
      <div className="header">
        <h1>Todo</h1>
      </div>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Write a new task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="task-input"
        />
        <button className="add-btn" onClick={addTodo}>
          + Add Task
        </button>
      </div>

      <div className="search-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ul className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo, index) => (
            <li key={index} className="todo-item">
              {editIndex === index ? (
                <>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="task-input"
                    style={{ flex: 1, marginRight: "8px" }}
                  />
                  <button className="save-btn" onClick={() => saveEdit(index)}>
                    <FaCheck />
                  </button>
                  <button className="cancel-btn" onClick={cancelEdit}>
                    <FaTimes />
                  </button>
                </>
              ) : (
                <>
                  <span className="todo-text">{todo}</span>
                  <div className="todo-actions">
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(index)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTodo(index)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        ) : (
          <p className="no-tasks">No tasks found</p>
        )}
      </ul>

      {todos.length > 0 && (
        <button className="clear-btn" onClick={clearAll}>
          Clear All Tasks
        </button>
      )}
    </div>
  );
}
