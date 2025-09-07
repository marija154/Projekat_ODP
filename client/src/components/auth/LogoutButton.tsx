import React from 'react';

const LogoutButton: React.FC = () => {
  const handleLogout = () => {
    // Briše token iz localStorage/sessionStorage
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');

    // Osvježava stranicu ili vraća na login
    window.location.href = '/';
  };

  return (
    <button onClick={handleLogout}>Odjavi se</button>
  );
};

export default LogoutButton;
