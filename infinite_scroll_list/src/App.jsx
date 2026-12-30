import { useState, useRef, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const sentinalRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetch(`https://picsum.photos/v2/list?page=${pageNo}&limit=3`)
        .then((res) => {
          return res.json();
        })
        .then((arr) => {
          if (arr.length > 0) {
            console.log("res", arr);
            setLoading(false);
            setItems((items) => [...items, ...arr]);
            setErr(null);
            console.log("new items", items);
          }
        })
        .catch((err) => {
          setErr(err);
          setItems([]);
          setLoading(false);
        });
    };
    loadData();
  }, [pageNo]);

  useEffect(() => {
    const node = sentinalRef.current;
    const observer = new IntersectionObserver((param) => {
      if (param[0].isIntersecting && !loading && !err) {
        setPageNo((prev) => prev + 1);
      }
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <>
      {items.map((item, index) => {
        return (
          <div key={index}>
            <img
              className="item-post"
              src={item.download_url}
              alt={item.author}
              style={{
                margin: "20px",
                borderRadius: "10px",
                height: "200px",
                width: "150px",
              }}
            />
          </div>
        );
      })}

      <div style={{ visibility: loading ? "visible" : "hidden" }}>
        Loading...
      </div>
      <div ref={sentinalRef} aria-hidden={true} style={{ height: "2px" }}></div>
      {!loading && items.length == 0 && <div>No image found!!</div>}
    </>
  );
}

export default App;
