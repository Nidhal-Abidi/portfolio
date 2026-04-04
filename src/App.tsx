import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const routerBasename =
  import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

function App() {
  useEffect(() => {
    console.log("Nidhal Labidi | Software Engineer");
  }, []);

  return (
    <BrowserRouter basename={routerBasename}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
