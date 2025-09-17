import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Resume from './pages/Resume';
import './styles/globals.css';
import './styles/animations.css';

// Función para renderizar el contenido principal de la app
function AppContent() {
  // Hook para obtener la ubicación actual del router
  const location = useLocation();

  return (
    <>
      {/* Elemento visual que cambia con cada ruta para efecto de transición */}
      <div key={location.pathname} className="scanline"></div>
      <Layout>
        {/* Bloque para definir todas las rutas de la aplicación */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </Layout>
    </>
  );
}

// Función principal de la aplicación
function App() {
  return (
    <Router>
      {/* Proveedor de contexto para el manejo de idiomas */}
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </Router>
  );
}

export default App;
