'use client';

import { useState, useEffect } from 'react';
import BotonIdioma from '@/components/BotonIdioma';
import { datosTraducciones } from '@/data/traducciones';

export default function App() {
  const [idiomaActual, setIdiomaActual] = useState('es');
  const [palabrasMostradas, setPalabrasMostradas] = useState([]);

  
  useEffect(() => {
    const palabrasActualizadas = datosTraducciones.map(elemento => elemento[idiomaActual]);
    setPalabrasMostradas(palabrasActualizadas);
  }, [idiomaActual]);

  
  const manejarCambioIdioma = (idioma) => {
    setIdiomaActual(idioma);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Botones de cambio de idioma */}
          <div className="flex gap-4 justify-center mb-6">
            <BotonIdioma
              idioma="es"
              etiqueta="Cambiar Idioma Español"
              alCambiarIdioma={manejarCambioIdioma}
            />
            <BotonIdioma
              idioma="en"
              etiqueta="Cambiar Idioma Inglés"
              alCambiarIdioma={manejarCambioIdioma}
            />
          </div>

          {/* Lista de palabras */}
          <div className="bg-gray-50 rounded-xl p-6">
            <ul className="space-y-2">
              {palabrasMostradas.map((palabra, indice) => (
                <li
                  key={indice}
                  className="bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200 text-gray-800 font-medium hover:shadow-md transition-shadow duration-200"
                >
                  {indice + 1}. {palabra}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}