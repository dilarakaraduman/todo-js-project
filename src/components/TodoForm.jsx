import { useState } from "react";

function TodoForm({ addTodo }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;

    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">

      <input
        type="text"
        placeholder="Yeni görev ekle..."
        className="border p-3 rounded w-full"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="bg-yellow-600 text-white px-4 rounded">
        Ekle
      </button>

    </form>
  );
}

export default TodoForm;

