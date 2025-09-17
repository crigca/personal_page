import { useState, useEffect } from 'react';

// Interfaz para las opciones del hook useTypewriter
interface UseTypewriterOptions {
  text: string;
  speed?: number;
  startDelay?: number;
  key?: string;
}

// Hook personalizado para efecto de máquina de escribir
const useTypewriter = ({ text, speed = 100, startDelay = 0, key }: UseTypewriterOptions) => {
  // Estado para el texto que se muestra actualmente
  const [displayText, setDisplayText] = useState('');
  // Estado para saber si está escribiendo
  const [isTyping, setIsTyping] = useState(false);

  // Efecto para controlar la animación de escritura
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    // Resetear texto cuando el efecto se ejecuta
    setDisplayText('');
    setIsTyping(false);

    // Función para iniciar la animación de escritura
    const startTyping = () => {
      setIsTyping(true);
      let index = 0;

      // Función recursiva para escribir cada carácter
      const typeNextChar = () => {
        if (index < text.length) {
          setDisplayText(text.substring(0, index + 1));
          index++;
          timeoutId = setTimeout(typeNextChar, speed);
        } else {
          setIsTyping(false);
        }
      };

      typeNextChar();
    };

    // Bloque para manejar delay inicial
    if (startDelay > 0) {
      timeoutId = setTimeout(startTyping, startDelay);
    } else {
      startTyping();
    }

    // Cleanup function para limpiar timeouts
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [text, speed, startDelay, key]);

  return { displayText, isTyping };
};

export default useTypewriter;