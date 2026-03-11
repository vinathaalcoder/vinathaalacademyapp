import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock checking for logged-in user on mount
  useEffect(() => {
    const checkAuth = async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const savedUser = localStorage.getItem('mockUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const loginWithGoogle = async () => {
    // Simulating Firebase Google Login
    const mockUser = {
      uid: 'user_12345',
      displayName: 'வினதாள் மாணவர்', // Mock Tamil name
      email: 'student@vinathaal.com',
      photoURL: 'https://i.pravatar.cc/150?img=11',
      role: 'student',
      district: 'சென்னை',
      vinaathal_id: 'VIN-A1B2C',
      streak_count: 5,
      total_points: 120,
    };
    localStorage.setItem('mockUser', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const loginWithEmail = async (email, password) => {
    // Simulating Firebase Email Login (admin vs student)
    const isAdmin = email.includes('admin');
    const mockUser = {
      uid: isAdmin ? 'admin_001' : 'user_54321',
      displayName: isAdmin ? 'Admin' : 'Tamil Student',
      email: email,
      role: isAdmin ? 'admin' : 'student',
      district: 'மதுரை',
      vinaathal_id: isAdmin ? 'VIN-ADMIN' : 'VIN-99999',
      streak_count: 0,
      total_points: 0,
    };
    localStorage.setItem('mockUser', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const logout = async () => {
    localStorage.removeItem('mockUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, loginWithEmail, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
