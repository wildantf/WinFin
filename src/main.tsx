import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { registerSW } from "virtual:pwa-register";
import { bootstrapApp } from "./bootstrap";
import { router } from "./routes";
import "./index.css";
import FinanceProvider from "@/providers/FinanceProvider";


registerSW({
  immediate: true,
});


async function main() {
  await bootstrapApp();

  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <FinanceProvider>
        <RouterProvider router={router} />
      </FinanceProvider>
    </React.StrictMode>
  );
}
main();