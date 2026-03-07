import { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import Navbar from "../components/Navbar";

function Home() {

  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const updateTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  return (

    <div
      className="w-screen h-screen bg-cover bg-center flex items-center "
      style={{
        backgroundImage:
          "url('https://4kwallpapers.com/images/walls/thumbs_3t/25811.jpg')"
      }}
    >

      {/* sağ tarafa kaydırılmış kutu */}
      <div className="mt-[10%] ml-[38%] backdrop-blur-md lightgreen shadow-2xl rounded-2xl p-10 w-[320px]">

        <h1 className="text-4xl font-bold text-center darkslategray mb-6">
          My Todo List
        </h1>

        <TodoForm addTodo={addTodo} />

        <p className="text-gray-600 mt-4 text-center">
          Toplam görev: {todos.length}
        </p>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
        />

      </div>

    </div>
  );
}

export default Home;