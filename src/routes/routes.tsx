import { Route, Routes } from "react-router-dom";
import { GamingScreenView } from "../features/gamingScreen/gamingScreenView";
import { GenerationSelector } from "../features/home/generationSelector";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<GenerationSelector />} />
      <Route path="/gaming" element={<GamingScreenView />} />
    </Routes>
  );
};

export default AppRoutes;
