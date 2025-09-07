// src/services/AuthService.ts
export const logout = () => {
  // Briše token iz localStorage ili sessionStorage
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');

  // Osvježava stranicu ili vraća na login
  window.location.href = '/';
};
