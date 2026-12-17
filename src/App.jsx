import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import ViajeProvider from "./context/ViajeProvider.jsx";
import Home from "./pages/Home.jsx";
import Perfil from "./pages/Perfil.jsx";
import Actividades from "./pages/Actividades.jsx";
import Gastos from "./pages/Gastos.jsx";
import Itinerario from "./pages/Itinerario.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";
import { Viaje } from "./pages/Viaje.jsx";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="viaje/:id" element={<ViajeProvider />}>
            <Route index element={<Viaje />} />
            <Route path="actividades" element={<Actividades />} />
            <Route path="itinerario" element={<Itinerario />} />
            <Route path="gastos" element={<Gastos />} />
          </Route>
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
