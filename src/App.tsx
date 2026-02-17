import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Morning from "./pages/Morning";
import Evening from "./pages/Evening";
import Prayer from "./pages/Prayer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/morning" element={<Morning />} />
        <Route path="/evening" element={<Evening />} />
        <Route path="/prayer" element={<Prayer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
