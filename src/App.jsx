import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 1. Importar a Navbar (verifique se a pasta é layout ou components)
import Navbar from './layout/Navbar';

// 2. Importar as Páginas
import PacotesPage from './routes/PacotesPage';
import ClientesPage from './routes/ClientesPage';
import ReservasPage from './routes/ReservasPage';
import DashboardPage from './routes/DashboardPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<PacotesPage />} />
          <Route path="/pacotes" element={<PacotesPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/reservas" element={<ReservasPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<h2>Página não encontrada (404)</h2>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
