import { useState } from 'react';
import Card from './Card.jsx';

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Encabezado de navegación */}
      <header className="bg-blue-900 px-6 py-3 shadow-md">
        <div className="container mx-auto flex items-center justify-between">
          {/* Marca */}
          <span className="text-white text-2xl font-extrabold tracking-wide">Tu Hogar</span>

          {/* Botón menú móvil (solo se ve en pantallas pequeñas) */}
          <button 
            className="text-white text-3xl focus:outline-none md:hidden" 
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Menú en pantallas grandes */}
          <nav className="hidden md:flex gap-12">
            <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Inicio</a>
            <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Propiedades</a>
            <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Contacto</a>
          </nav>
        </div>

        {/* Menú desplegable en móviles */}
        {menuAbierto && (
          <div className="md:hidden mt-2 px-6 pb-4">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Inicio</a>
              <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Propiedades</a>
              <a href="#" className="text-white text-lg hover:text-blue-300 transition-colors">Contacto</a>
            </nav>
          </div>
        )}
      </header>

      {/* Sección principal */}
      <section className="max-w-4xl mx-auto mt-20 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-7">¡Bienvenido a Tu Hogar!</h1>
        <p className="text-2xl text-gray-700 mb-10">Descubre las mejores propiedades para comprar o alquilar.</p>
        {/* <Card /> */}
      </section>
    </div>
  );
}
