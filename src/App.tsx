import { RouterProvider } from "react-router-dom";
import routes from "./router.tsx/Router";

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
