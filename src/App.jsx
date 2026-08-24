import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Ropas from './pages/Ropas'
import Vestido from './pages/Vestido'
import Conjunto from './pages/Conjunto'


import './App.css'

// Definición de las rutas de la aplicación.
// La ruta padre "/" usa <Layout />; sus rutas hijas se renderizan
// dentro del <Outlet /> definido en el Layout.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Ropas />} />
        <Route path="ropa" element={<Ropas />} />
        <Route path="vestido" element={<Vestido />} />
        <Route path="conjunto" element={<Conjunto />} />
      </Route>
    </Routes>
  )
}

export default App
