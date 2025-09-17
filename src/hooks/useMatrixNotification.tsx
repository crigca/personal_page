import { useCallback } from 'react';

// Tipos de notificaciones disponibles
type NotificationType = 'SUCCESS' | 'ERROR' | 'LANG';

// Hook personalizado para mostrar notificaciones estilo matrix
const useMatrixNotification = () => {
  // Función para mostrar notificaciones con efecto visual
  const showNotification = useCallback((type: NotificationType, message: string) => {
    // Remover notificación existente si la hay
    const existing = document.querySelector('.matrix-notification');
    if (existing) existing.remove();

    // Bloque para crear nueva notificación
    const notification = document.createElement('div');
    notification.className = 'matrix-notification';
    notification.innerHTML = `
      <div class="notification-line"></div>
      <span class="notification-type">[${type}]</span>
      <span class="notification-msg">${message}</span>
    `;

    // Agregar clase según tipo y mostrar en pantalla
    notification.classList.add(type.toLowerCase());
    document.body.appendChild(notification);

    // Animación de entrada
    setTimeout(() => notification.classList.add('show'), 10);

    // Bloque para remover notificación después de 4 segundos
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 600);
    }, 4000);
  }, []);

  return { showNotification };
};

export default useMatrixNotification;