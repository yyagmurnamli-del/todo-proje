// Basit todo modeli
export function createTodo(text) {
  return {
    id: Date.now().toString(),
    text: text.trim(),
    isDone: false,
  };
}
