import React, { useState } from 'react';
import { ContentsPage } from './pages/contents/ContentsPage';
import { LoginPage } from './pages/auth/LoginPage';

const App: React.FC = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);

  const handleLogin = (username: string, role: string) => {
    setUser({ username, role });
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null); // resetuje user, efektivno logout
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-purple-600 text-white flex justify-between items-center px-6 py-4 shadow">
        <h1 className="text-2xl font-bold">🎥 ScreenTime</h1>
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="font-semibold">
                Dobrodošao, {user.username} ({user.role})
              </span>
              <button
                onClick={handleLogout}
                className="bg-white text-purple-600 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                Odjavi se
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-white text-purple-600 px-4 py-2 rounded hover:bg-gray-200 transition"
            >
              Prijava
            </button>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="p-6">
        <ContentsPage user={user} />
      </main>

      {/* Login modal */}
      {showLogin && <LoginPage onClose={() => setShowLogin(false)} onLogin={handleLogin} />}
    </div>
  );
};

export default App;
