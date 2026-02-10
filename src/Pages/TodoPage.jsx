import { useState } from "react";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";
import { createTodo } from "../Interfaces/todo";

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null); // {id, text} veya null
  const [editText, setEditText] = useState("");

  const addTodo = (text) => {
    const newTodo = createTodo(text);
    setTodos((prev) => [newTodo, ...prev]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const startEdit = (todo) => {
    setEditing(todo);
    setEditText(todo.text);
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditText("");
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === editing.id ? { ...t, text: editText.trim() } : t))
    );
    cancelEdit();
  };

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", padding: 16 }}>
      <h1 style={{ marginBottom: 12 }}>Todo Uygulaması</h1>

      <TodoForm onAdd={addTodo} />

      {editing && (
        <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ flex: 1, padding: 10 }}
          />
          <button onClick={saveEdit} style={{ padding: "10px 14px" }}>
            Kaydet
          </button>
          <button onClick={cancelEdit} style={{ padding: "10px 14px" }}>
            Vazgeç
          </button>
        </div>
      )}

      <TodoList items={todos} onDelete={deleteTodo} onStartEdit={startEdit} />
    </div>
  );
}

export default TodoPage;
