import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { logtoConfig } from "@/components/logto/logto-example";
import "@/styles/globals.css";
import { LogtoProvider } from "@logto/react";
import App from "./App";
import { Provider } from "./provider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LogtoProvider config={logtoConfig}>
      <BrowserRouter>
        <Provider>
          <App />
        </Provider>
      </BrowserRouter>
    </LogtoProvider>
  </React.StrictMode>,
);
