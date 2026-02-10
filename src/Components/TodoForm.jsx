import { useState } from "react";

function TodoForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    onAdd({
      name,
      email,
      phone,
      company,
    });

    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
  };

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-sky-300 mb-5">
        <span className="text-2xl">＋</span>
        Yeni Kullanıcı Ekle
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-slate-200 mb-1">Ad Soyad *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Ahmet Yılmaz"
            className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-200 mb-1">Email *</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Örn: ahmet@email.com"
            className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-200 mb-1">Telefon</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Örn: 0532 123 4567"
            className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-200 mb-1">Şirket</label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Örn: ABC Teknoloji"
            className="w-full rounded-lg bg-slate-950/40 border border-slate-700 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2 font-medium text-white"
        >
          Kullanıcı Ekle
        </button>

        <p className="text-xs text-slate-400">(*) zorunlu alanlar</p>
      </form>
    </div>
  );
}

export default TodoForm;
