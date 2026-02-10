function TodoList({ items, onDelete, onStartEdit }) {
  if (!items?.length) {
    return <p className="text-slate-400 mt-4">Henüz kullanıcı yok.</p>;
  }

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold text-slate-100 mb-3 flex items-center gap-2">
        <span className="text-lg">👥</span> Kullanıcı Listesi
      </h3>

      <div className="space-y-4">
        {items.map((u) => (
          <div
            key={u.id}
            className="rounded-2xl bg-white/5 border border-white/10 p-5 flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-lg font-semibold text-sky-300">{u.name}</div>

              <div className="mt-2 space-y-1 text-slate-200">
                <div className="flex items-center gap-2">
                  <span>📧</span>
                  <span className="text-sm">{u.email}</span>
                </div>

                {u.phone && (
                  <div className="flex items-center gap-2">
                    <span>📱</span>
                    <span className="text-sm">{u.phone}</span>
                  </div>
                )}

                {u.company && (
                  <div className="flex items-center gap-2">
                    <span>🏢</span>
                    <span className="text-sm">{u.company}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onStartEdit(u)}
                className="rounded-lg bg-slate-700 hover:bg-slate-600 px-4 py-2 text-sm font-medium text-white"
              >
                Düzenle
              </button>

              <button
                onClick={() => onDelete(u.id)}
                className="rounded-lg bg-rose-600 hover:bg-rose-500 px-4 py-2 text-sm font-medium text-white"
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
