import "./App.css";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

function App() {
  const [searchText, setSearchText] = useState("");
  const [recipeList, setRecipeList] = useState([]);
  const [loading, setLoadingText] = useState(true);

  useEffect(() => {
    const loadRecipes = async () => {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`,
      );
      setLoadingText(false);
      setRecipeList(response.data.meals || []);
    };

    const timeOutId = setTimeout(() => {
      loadRecipes();
    }, 500);
    return () => {
      clearTimeout(timeOutId);
    };
  }, [searchText]);
  return (
    <>
      <input
        type="text"
        placeholder="Search product..."
        style={{ margin: "20px", height: "20px" }}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
      />

      {loading ? (
        <div>Loading...</div>
      ) : !loading && recipeList.length > 0 ? (
        recipeList.map((recipe) => (
          <div key={recipe.idMeal}>{recipe.strMeal}</div>
        ))
      ) : (
        <div>No recipe found</div>
      )}
    </>
  );
}

export default App;
