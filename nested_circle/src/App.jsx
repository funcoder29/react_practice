import "./App.css";

function App() {
  return Circle();
}

function NestedCircle({ depth, maxDepth }) {
  if (depth > maxDepth) return null;
  else {
    const size = (maxDepth - depth + 1) * 80;
    return (
      <>
        <div
          style={{
            borderRadius: "50%",
            border: "1px solid red",
            width: size,
            height: size,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <NestedCircle depth={depth + 1} maxDepth={maxDepth}></NestedCircle>
        </div>
      </>
    );
  }
}

const Circle = () => {
  return <NestedCircle depth={1} maxDepth={5}></NestedCircle>;
};

export default App;
