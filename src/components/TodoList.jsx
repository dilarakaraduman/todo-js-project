import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo,updateTodo }) {

  return (
    <div className="flex flex-col gap-3 mt-4">

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}

        />
      ))}

    </div>
  );
}

export default TodoList;