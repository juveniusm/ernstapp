import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const mount = () => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
};

// When loaded inside an Office host (PowerPoint content add-in), wait for
// Office.onReady so the host is ready before we mount. Outside Office,
// `Office` is undefined and we mount immediately.
declare const Office: { onReady: (cb: () => void) => void } | undefined;
if (typeof Office !== "undefined" && Office?.onReady) {
  Office.onReady(mount);
} else {
  mount();
}
