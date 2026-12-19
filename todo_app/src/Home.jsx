import { Plus } from "lucide-react";
export const Home = () => {
  return (
    <>
      <h2>My ToDo List</h2>
      <div className="container">
        <input type="text" placeholder="Add your task..."></input>
        <>
          <button className="add-btn">
            <Plus color="white" size={20} />
          </button>
        </>
      </div>
      <h3>My Tasks</h3>
    </>
  );
};
