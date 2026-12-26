import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./Pages/Home"));

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
    </Routes>
  );
};

export default App;