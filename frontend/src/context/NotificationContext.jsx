import { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Load mock alerts
    fetch('/data/mock-data.json')
      .then(res => res.json())
      .then(data => {
        setAlerts(data.alerts);
        setUnreadCount(data.alerts.filter(a => !a.is_read).length);
      });

    // Initialize Socket.IO connection
    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:5002';
    const socketInstance = io(wsUrl, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
    });

    socketInstance.on('connect', () => {
      console.log('WebSocket connected');
      socketInstance.emit('join-room', 'user-1');
    });

    socketInstance.on('alert:new', (alert) => {
      setAlerts(prev => [alert, ...prev]);
      setUnreadCount(prev => prev + 1);
    });

    socketInstance.connect();
    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const markAsRead = (alertId) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, is_read: true } : alert
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, is_read: true })));
    setUnreadCount(0);
  };

  return (
    <NotificationContext.Provider
      value={{ alerts, unreadCount, markAsRead, markAllAsRead, socket }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
