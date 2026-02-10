import { useState } from "react";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";
import { createTodo } from "../Interfaces/todo";

function TodoPage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [edit, setEdit] = useState({ name: "", email: "", phone: "", company: "" });

  const addUser = ({ name, email, phone, company }) => {
    const newItem = createTodo(name, email, phone, company);
    setItems((prev) => [newItem, ...prev]);
  };

  const deleteUser = (id) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const startEdit = (user) => {
    setEditing(user);
    setEdit({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      company: user.company || "",
    });
  };

  const cancelEdit = () => {
    setEditing(null);
    setEdit({ name: "", email: "", phone: "", company: "" });
  };

  const saveEdit = () => {
    if (!edit.name.trim() || !edit.email.trim()) return;

    setItems((prev) =>
      prev.map((x) =>
        x.id === editing.id
          ? {
              ...x,
              name: edit.name.trim(),
              email: edit.email.trim(),
              phone: edit.phone.trim(),
              company: edit.company.trim(),
            }
          : x
      )
    );
    cancelEdit();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-start justify-center p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-6">Todo Uygulaması</h1>

        {/* FORM */}
        <TodoForm onAdd={addUser} />

        {/* DÜZENLEME PANELİ */}
        {editing && (
          <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-6">
            <h2 className="text-lg font-semibold text-sky-300 mb-4">
              Düzenle: {editing.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-200 mb-1">Ad Soyad *</label>
                <input
                  value={edit.name}
                  onChange={(e) => setEdit((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-200 mb-1">Email *</label>
                <input
                  value={edit.email}
                  onChange={(e) => setEdit((p) => ({ ...p, email: e.target.value }))}
                  className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-200 mb-1">Telefon</label>
                <input
                  value={edit.phone}
                  onChange={(e) => setEdit((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-200 mb-1">Şirket</label>
                <input
                  value={edit.company}
                  onChange={(e) => setEdit((p) => ({ ...p, company: e.target.value }))}
                  className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={saveEdit}
                className="rounded-lg bg-sky-600 hover:bg-sky-500 px-5 py-2 font-medium text-white"
              >
                Kaydet
              </button>
              <button
                onClick={cancelEdit}
                className="rounded-lg bg-slate-700 hover:bg-slate-600 px-5 py-2 font-medium text-white"
              >
                Vazgeç
              </button>
            </div>
          </div>
        )}

        {/* LİSTE */}
        <TodoList items={items} onDelete={deleteUser} onStartEdit={startEdit} />
      </div>
    </div>
  );
}

export default TodoPage;
