import ListaPage from "./pages/ListaPage"
import UjPage from "./pages/UjPage"
import IndexLista from "./pages/IndexLista"
import ModositasPage from "./pages/ModositasPage"
import Navbar from "./components/Navbar"

import { BrowserRouter, Routes, Route } from "react-router-dom"

import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<IndexLista />} />
        <Route path="/lista" element={<ListaPage />} />
        <Route path="/modosit" element={<ModositasPage />} />
        <Route path="/uj" element={<UjPage />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App