import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

import { store } from "./store";
import { Provider } from "react-redux";

import App from "./App.jsx";
import "./index.css";
import "antd/dist/reset.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
