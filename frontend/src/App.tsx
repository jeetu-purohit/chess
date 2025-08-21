import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Landing } from "./screen/landing";
import { Game } from "./screen/game";

function App() {
  return (
    <div className="h-screen bg-slate-900 flex w-full justify-center items-center ">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
