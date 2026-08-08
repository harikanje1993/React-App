import "./App.css";
import ParentToChildData from "./Components/ParentToChildData";
import ChildToParentData from "./Components/ChildToParentData";
import ListData from "./Components/ListData";

function App() {
  return (
    <div className="App">
      <ParentToChildData />
      <ChildToParentData />
      <ListData></ListData>
    </div>
  );
}

export default App;
