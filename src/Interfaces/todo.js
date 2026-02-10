export const createTodo = (name, email, phone, company) => ({
  id: crypto?.randomUUID ? crypto.randomUUID() : Date.now().toString(),
  name: name.trim(),
  email: email.trim(),
  phone: phone.trim(),
  company: company.trim(),
  createdAt: new Date().toISOString(),
});
