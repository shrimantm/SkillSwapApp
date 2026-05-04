import React, { createContext, useContext, useState, useCallback } from 'react';
import { CURRENT_USER, USERS, CHATS, NOTIFICATIONS } from '../data/dummyData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [matches, setMatches] = useState(USERS);
  const [chats, setChats] = useState(CHATS);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const login = useCallback((email, password) => {
    // Simulated login
    setUser(CURRENT_USER);
    setIsAuthenticated(true);
    return true;
  }, []);

  const signup = useCallback((userData) => {
    const newUser = {
      ...CURRENT_USER,
      ...userData,
    };
    setUser(newUser);
    setIsAuthenticated(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;
  const unreadChatCount = chats.reduce((acc, c) => acc + c.unread, 0);

  const value = {
    user,
    isAuthenticated,
    matches,
    chats,
    notifications,
    login,
    signup,
    logout,
    markNotificationRead,
    unreadNotificationCount,
    unreadChatCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
