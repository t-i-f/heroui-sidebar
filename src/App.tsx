
import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";


import Callback from "@/components/logto/callback";
import PrivateRoute from "@/components/logto/PrivateRoute";
import { setNavigate } from "@/components/react-router-dom/setNavigate";
import tabRoutesIterator from "@/components/react-router-dom/tabRoutesIterator";
import HomePage, { homeTabs } from "@/pages/home";
import ExamplePage, { exampleTabs } from "@/pages/example";

function App() {

  const navigate = useNavigate();

  useEffect(() => {
    setNavigate(navigate);
  }, [navigate]);

  return (
    <Routes>
      <Route element={<Callback />} path="/callback" />
      <Route element={<PrivateRoute />}>
        <Route path="" element={<HomePage />}>
          { homeTabs.map(tabRoutesIterator) }
        </Route>
        <Route path="/example" element={<ExamplePage />}>
          { exampleTabs.map(tabRoutesIterator) }
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
