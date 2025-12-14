import j from "./config.json"
import fs from "fs";
import path from "path";
import hb from "handlebars";

import helpers from 'handlebars-helpers';

helpers({
  handlebars: hb
});

fs.mkdirSync('output', { recursive: true });

// const route = hb.compile(`
// import { Route } from "react-router-dom";

// import PrivateRoute from "@/components/logto/PrivateRoute";
// import tabRoutesIterator from "@/components/react-router-dom/tabRoutesIterator";
// {{#each routes}}
// import {{capitalize key}}Page, { {{key}}Tabs } from "@/pages/{{key}}";
// {{/each}}

// function App() {

//   return (
//     <Route element={<PrivateRoute />}>
// {{#each routes}}
//         <Route path="{{href}}" element={<{{capitalize key}}Page />}>
//           { {{key}}Tabs.map(tabRoutesIterator) }
//         </Route>
// {{/each}}
//     </Route>
//   );
// }

// export default App;
// `);

const route = hb.compile(`
import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";


import Callback from "@/components/logto/callback";
import PrivateRoute from "@/components/logto/PrivateRoute";
import { setNavigate } from "@/components/react-router-dom/setNavigate";
import tabRoutesIterator from "@/components/react-router-dom/tabRoutesIterator";
{{#each routes}}
import {{capitalize key}}Page, { {{key}}Tabs } from "@/pages/{{key}}";
{{/each}}

function App() {

  const navigate = useNavigate();

  useEffect(() => {
    setNavigate(navigate);
  }, [navigate]);

  return (
    <Routes>
      <Route element={<Callback />} path="/callback" />
      <Route element={<PrivateRoute />}>
{{#each routes}}
        <Route path="{{href}}" element={<{{capitalize key}}Page />}>
          { {{key}}Tabs.map(tabRoutesIterator) }
        </Route>
{{/each}}
      </Route>
    </Routes>
  );
}

export default App;
`)

export function createRoutes() {
  const data = route(j);
  const f = `App.tsx`
  console.log(f)
  fs.writeFileSync(path.join("output", f), data, { encoding: "utf-8" });
}

createRoutes();