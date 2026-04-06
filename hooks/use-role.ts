import { useEffect, useState } from 'react';
import { UserRole } from '@/lib/types';

export function useRole() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [userId, setUserId] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedRole = localStorage.getItem('userRole') as UserRole | null;
    const savedUserId = localStorage.getItem('userId') || '';
    const savedUserName = localStorage.getItem('userName') || '';
    
    setRole(savedRole);
    setUserId(savedUserId);
    setUserName(savedUserName);
  }, []);

  const setUserRole = (newRole: UserRole) => {
    localStorage.setItem('userRole', newRole);
    setRole(newRole);
  };

  const logout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    setRole(null);
    setUserId('');
    setUserName('');
  };

  return {
    role,
    userId,
    userName,
    mounted,
    setUserRole,
    logout,
    isUser: role === 'user',
    isDriver: role === 'driver',
  };
}
