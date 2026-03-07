import { useState } from "react";

function TodoItem({ todo, deleteTodo, toggleTodo, updateTodo }) {

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text || "");

  const handleUpdate = () => {

    if (text.trim() === "") return;

    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (

    <div className="bg-white shadow p-3 rounded flex justify-between items-center">

      {isEditing ? (
        <input
          className="border p-2 rounded w-full mr-3"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <span
          className={`flex-1 cursor-pointer ${
            todo.completed ? "line-through text-gray-400" : ""
          }`}
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">

        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Kaydet
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-green-500 px-3 py-1 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-green-950 text-white px-3 py-1 rounded"
        >
          Sil
        </button>

      </div>

    </div>
  );
}

export default TodoItem;