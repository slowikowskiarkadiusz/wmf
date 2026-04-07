import { init } from "@module-federation/enhanced/runtime";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

init({
  name: 'host',
  remotes: [
    {
      name: 'remote',
      type: 'global',
      entry: 'http://localhost:5174/remoteEntry.js',
      entryGlobalName: 'scope',  // ← zmień na 'scope'
    },
  ],
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
