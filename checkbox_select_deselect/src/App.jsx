import { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    { id: 1, label: "React", checked: false },
    { id: 2, label: "Vue", checked: false },
    { id: 3, label: "Angular", checked: false },
    { id: 4, label: "Svelte", checked: false },
  ]);

  const deSelectAll = () => {
    console.log(items);
    setItems(items.map((item) => ({ ...item, checked: false })));
  };
  const selectAll = () => {
    setItems(items.map((item) => ({ ...item, checked: true })));
  };
  return (
    <>
      <button onClick={() => selectAll()}>Select All</button>
      <button onClick={() => deSelectAll()}>Deselect all</button>
      <p></p>
      <p></p>
      {items.map((item, index) => (
        <div key={item.id} className="container">
          <button
            onClick={() => {
              setItems(
                items.map((currentItem) =>
                  currentItem.id === item.id
                    ? { ...currentItem, checked: !currentItem.checked }
                    : currentItem,
                ),
              );
            }}
          >
            {item.checked ? "✔ " : "✗ "}
          </button>
          <div className="label">{item.label}</div>
        </div>
      ))}
    </>
  );
}

export default App;
