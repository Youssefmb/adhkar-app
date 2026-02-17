import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Morning from "./pages/Morning";
import Evening from "./pages/Evening";
import Prayer from "./pages/Prayer";
import Adhkar from "./pages/Adhkar";
import AdhkarDetails from "./pages/AdhkarDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/morning" element={<Morning />} />
        <Route path="/evening" element={<Evening />} />
        <Route path="/prayer" element={<Prayer />} />
        <Route path="/adhkar" element={<Adhkar />} />
        <Route path="/adhkar/:id" element={<AdhkarDetails />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
