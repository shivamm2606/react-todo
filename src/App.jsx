import { useState, useEffect, useRef } from "react";
import Navbar from "./Components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(false);

  useEffect(() => {
    const todosString = localStorage.getItem("todos");
    if (todosString) {
      setTodos(JSON.parse(todosString));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleFinished = (e) => {
    setshowFinished(!showFinished);
  };

  const handleAdd = () => {
    if (todo.trim().length === 0) {
      return; // stop if input is empty
    }
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  };

  const handleEdit = (e) => {
    let id = e.target.name;
    let t = todos.filter((item) => {
      return item.id === id;
    });
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
  };

  const handleDelete = (e) => {
    let id = e.target.name;
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
  };

  return (
    <>
      <Navbar />
      <div className="mx-auto my-6 max-w-xl rounded-2xl bg-violet-100/90 p-6 min-h-[85vh]">
        <div className="addtodo">
          <h2 className="text-lg font-bold mb-4 text-violet-800 text-center ">
            Add a Todo
          </h2>

          <div className="flex items-center gap-2">
            <input
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              value={todo}
              type="text"
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 rounded-xl bg-white/40 backdrop-blur-md border border-gray-400/50
               placeholder:text-violet-400 text-violet-800
               focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
            />

            <button
              id="savebtn"
              onClick={handleAdd}
              disabled={todo.length < 1}
              className="px-3 py-3 rounded-xl backdrop-blur-md disabled:bg-violet-400/80 bg-violet-700/80
                     border border-white/40 text-white font-semibold shadow-lg
                     hover:bg-violet-800 transition-all duration-300 cursor-pointer "
            >
              Save task
            </button>
          </div>
        </div>

        {todos.length > 0 && (
          <div className="flex justify-between items-center mt-5 mb-4 transition-all ">
            <h2 className="text-lg font-bold text-violet-800">Your Todos</h2>
            <button
              onClick={handleFinished}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95 transition "
            >
              {showFinished ? "Hide finished" : "Show finished"}
            </button>
          </div>
        )}

        <div className="Todos space-y-3">
          {todos.length === 0 && (
            <div className="font-bold text-lg mt-4 text-gray-600 ">
              No todos to display!
            </div>
          )}

          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div /*indidual container of separete todo*/
                  key={item.id}
                  className={
                    item.isCompleted
                      ? " todo-item bg-green-300 "
                      : " todo-item bg-white/50  "
                  }
                >
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <input
                      onChange={handleCheckbox}
                      checked={item.isCompleted}
                      type="checkbox"
                      value={item.isCompleted}
                      className="h-4 w-4 accent-violet-500 cursor-pointer "
                      name={item.id}
                      id=""
                    />

                    <p className="whitespace-normal wrap-break-words ">
                      {item.todo}
                    </p>
                  </div>

                  <div className=" buttons flex gap-2">
                    <button
                      onClick={handleEdit}
                      name={item.id}
                      className="px-3 py-1.5 text-sm rounded-md
                         bg-blue-500/80 text-white
                         hover:bg-blue-600 transition cursor-pointer "
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={handleDelete}
                      name={item.id}
                      className="px-3 text-center py-1.5 text-sm rounded-md
                         bg-red-500/80 text-white
                         hover:bg-red-600 transition cursor-pointer "
                    >
                      <MdDeleteForever />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
