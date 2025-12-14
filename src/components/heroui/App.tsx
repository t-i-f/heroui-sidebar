import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import IndexPage from "@/pages/index";

import Callback from "@/components/logto/callback";
import PrivateRoute from "@/components/logto/PrivateRoute";
import { setNavigate } from "@/components/react-router-dom/setNavigate";
import tabRoutesIterator from "@/components/react-router-dom/tabRoutesIterator";
import { tabsExample } from "./tabs/tabs-example";

function App() {

  const navigate = useNavigate();

  useEffect(() => {
    setNavigate(navigate);
  }, [navigate]);

  return (
    <Routes>
      <Route element={<Callback />} path="/callback" />
      {/* Protected routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<IndexPage />}>
          {tabsExample.map(tabRoutesIterator)}
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
