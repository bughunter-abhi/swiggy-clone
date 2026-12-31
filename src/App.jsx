import Header from "./COMPONENTS/SecondHeader";
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />  
    </div>
  );
};

export default App;