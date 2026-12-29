import { useState, useRef, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetch(`https://picsum.photos/v2/list?page=${pageNo}&limit=3`)
        .then((res) => {
          return res.json();
        })
        .then((arr) => {
          console.log("res", arr);
          setLoading(false);
          if (arr.length > 0) setItems((items) => [...items, ...arr]);
          console.log("new items", items);
        });
    };
    loadData();
  }, [pageNo]);

  useEffect(() => {
    const observer = new IntersectionObserver((param) => {
      if (param[0].isIntersecting && !loading) {
        setPageNo((prev) => prev + 1);
      }
    });
    const allImages = document.querySelectorAll(".item-post");
    const lastElement = allImages[allImages.length - 1];

    if (lastElement) {
      observer.observe(lastElement);
    }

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
    </>
  );
}

export default App;
