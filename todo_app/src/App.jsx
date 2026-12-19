import { useState, useReducer, useRef } from "react";
import { Plus, PencilLine, Trash2 } from "lucide-react";

import "./App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editingText, setEditingText] = useState("");

  const [filter, setFilter] = useState("all");

  const reducerFunc = (state, action) => {
    switch (action.type) {
      case "ADD":
        setInputText("");
        return [
          ...state,
          {
            id: Date.now(),
            text: action.payload.text,
            completed: action.payload.completed,
          },
        ];

      case "EDIT":
        const updatedTasks = state.map((task) =>
          task.id === action.payload.id ? action.payload : task,
        );

        return updatedTasks;
      case "DELETE":
        const updatedTasksNew = state.filter(
          (task) => task.id !== action.payload.id,
        );

        return updatedTasksNew;
      default:
        return state;
    }
  };
  const [tasks, dispatch] = useReducer(reducerFunc, []);

  const filteredTasks =
    filter === "active"
      ? tasks.filter((task) => task.completed == false)
      : filter === "completed"
        ? tasks.filter((task) => task.completed == true)
        : tasks;

  return (
    <>
      <h2>My ToDo List</h2>
      <div className="container">
        <input
          type="text"
          placeholder="Add your task..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        ></input>
        <>
          <button
            className="add-btn"
            disabled={!inputText.trim()}
            onClick={() =>
              dispatch({
                type: "ADD",
                payload: { text: inputText, completed: false },
              })
            }
          >
            <Plus color="white" size={20} />
          </button>
        </>
      </div>
      {tasks.length > 0 && <h3>My Tasks</h3>}
      {tasks.length > 0 && (
        <div>
          <button
            style={
              filter == "all"
                ? { fontWeight: "bold", marginRight: "10px", border: "none" }
                : { fontWeight: "normal", marginRight: "10px", border: "none" }
            }
            onClick={() => {
              setFilter("all");
            }}
          >
            All
          </button>

          <button
            style={
              filter === "active"
                ? {
                    fontWeight: "bold",
                    marginRight: "10px",
                    border: "none",
                  }
                : {
                    fontWeight: "normal",
                    marginRight: "10px",
                    border: "none",
                  }
            }
            onClick={() => {
              setFilter("active");
            }}
          >
            Active
          </button>

          <button
            style={
              filter === "completed"
                ? { fontWeight: "bold", marginRight: "10px", border: "none" }
                : { fontWeight: "normal", marginRight: "10px", border: "none" }
            }
            onClick={() => {
              setFilter("completed");
            }}
          >
            Completed
          </button>
        </div>
      )}
      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => {
                dispatch({
                  type: "EDIT",
                  payload: { ...task, completed: !task.completed },
                });
              }}
            />
            {editingId === task.id ? (
              <span>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => {
                    setEditingText(e.target.value);
                  }}
                  disabled={!editingText.trim()}
                ></input>
                <span
                  style={{ marginLeft: "10px" }}
                  onClick={() => {
                    setEditingId("");
                    dispatch({
                      type: "EDIT",
                      payload: { ...task, text: editingText },
                    });
                  }}
                >
                  Save
                </span>
                <span
                  style={{ marginLeft: "10px" }}
                  onClick={() => {
                    setEditingId("");
                    setEditingText("");
                  }}
                >
                  Cancel
                </span>
              </span>
            ) : (
              <span>{task.text}</span>
            )}
            <PencilLine
              color="gray"
              size={13}
              style={{ marginLeft: "20px" }}
              onClick={() => {
                setEditingId(task.id);
                setEditingText(task.text);
              }}
            />
            <Trash2
              color="gray"
              size={13}
              style={{ marginLeft: "20px" }}
              onClick={() => {
                dispatch({ type: "DELETE", payload: task });
              }}
            />
          </li>
        ))}
      </ul>
      {filteredTasks.length == 0 && <div>No task to display</div>}
    </>
  );
}

export default App;
