import { useCallback } from 'react';

type NotificationType = 'SUCCESS' | 'ERROR' | 'LANG';

const useMatrixNotification = () => {
  const showNotification = useCallback((type: NotificationType, message: string) => {
    // Remove existing notification
    const existing = document.querySelector('.matrix-notification');
    if (existing) existing.remove();

    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'matrix-notification';
    notification.innerHTML = `
      <div class="notification-line"></div>
      <span class="notification-type">[${type}]</span>
      <span class="notification-msg">${message}</span>
    `;

    notification.classList.add(type.toLowerCase());
    document.body.appendChild(notification);

    // Show animation
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove after 4 seconds
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 600);
    }, 4000);
  }, []);

  return { showNotification };
};

export default useMatrixNotification;