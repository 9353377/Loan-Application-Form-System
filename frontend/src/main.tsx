import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import {
  LoanApplicationProvider,
} from "./context/LoanApplicationContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LoanApplicationProvider>
      <App />
    </LoanApplicationProvider>
  </StrictMode>
);