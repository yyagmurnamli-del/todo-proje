function TodoList({ items, onDelete, onStartEdit }) {
  if (!items.length) return <p>Henüz todo yok.</p>;

  return (
    <ul style={{ marginTop: 16, paddingLeft: 18 }}>
      {items.map((t) => (
        <li
          key={t.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            marginBottom: 10,
          }}
        >
          <span>{t.text}</span>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => onStartEdit(t)} style={{ padding: "6px 10px" }}>
              Düzenle
            </button>
            <button onClick={() => onDelete(t.id)} style={{ padding: "6px 10px" }}>
              Sil
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
