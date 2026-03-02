import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.tsx";
import { QueryProvider } from "./providers/query.tsx";
import { RightToLeftProvider } from "./providers/rightToLeft.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <RightToLeftProvider>
        <App />
      </RightToLeftProvider>
    </QueryProvider>
  </StrictMode>
);
