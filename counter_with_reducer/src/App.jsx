import { useReducer } from "react";

import "./App.css";

function App() {
  const countReducer = (state, action) => {
    console.log(action);
    switch (action.type) {
      case "INCREMENT": {
        return { count: state.count + 1 };
      }
      case "DECREMENT": {
        return { count: Math.max(0, state.count - 1) };
      }

      case "RESET": {
        return { count: 0 };
      }
      default:
        return { count: state.count };
    }
  };
  const [state, dispatch] = useReducer(countReducer, { count: 0 });

  return (
    <>
      <h1>Count: {state.count}</h1>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset </button>
    </>
  );
}

export default App;
