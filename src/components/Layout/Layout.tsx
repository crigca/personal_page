import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

// Interfaz para las props del componente Layout
interface LayoutProps {
  children: React.ReactNode;
}

// Función para estructura principal de la aplicación
const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      {/* Navegación principal */}
      <Navigation />
      {/* Contenido principal de cada página */}
      <main>{children}</main>
      {/* Footer con links sociales */}
      <Footer />
    </>
  );
};

export default Layout;