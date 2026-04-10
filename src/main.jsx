import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import ApiFetch from "./ApiFetch.jsx";
import ApiFetchRedux from "./ApiFetchRedux.jsx";
import ApiFetchTanStackQuery from "./ApiFetchTanStackQuery.jsx";
import CrudThreeWaysDemo from "./CrudThreeWaysDemo.jsx";
import HttpMethodsDemo from "./HttpMethodsDemo.jsx";
import { store } from "./store/store.js";
import { queryClient } from "./queryClient.js";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/apifetch", element: <ApiFetch /> },
  { path: "/apifetch/tanstack", element: <ApiFetchTanStackQuery /> },
  { path: "/apifetch/redux", element: <ApiFetchRedux /> },
  { path: "/http-methods", element: <HttpMethodsDemo /> },
  { path: "/crud-three-ways", element: <CrudThreeWaysDemo /> },
]);

/**
 * Provider order (andar se bahar):
 * 1) Redux — global app state
 * 2) TanStack Query — server state / API cache (docs: https://tanstack.com/query/latest/docs/framework/react/installation)
 * 3) Router — pages
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
