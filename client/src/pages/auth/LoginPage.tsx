 import React, { useState } from "react";

interface LoginPageProps {
  onClose: () => void;
  onLogin: (username: string, role: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onClose, onLogin }) => {
  const [korisnickoIme, setKorisnickoIme] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [role, setRole] = useState<"ADMIN" | "USER">("USER");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // optional: basic client-side validation
    if (!korisnickoIme.trim() || !lozinka.trim()) {
      alert("Unesite korisničko ime i lozinku.");
      return;
    }
    onLogin(korisnickoIme.trim(), role);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-md mx-4">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* top gradient */}
          <div className="px-6 py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400">
            <div className="flex items-center justify-between">
              <h2 className="text-white text-2xl font-extrabold">🎥 ScreenTime</h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="text-white/90 hover:text-white text-xl rounded-full p-1"
              >
                ✖
              </button>
            </div>
            <p className="text-white/90 mt-2 text-sm">Prijavi se da ocenjuješ i dobiješ pristup korisničkim funkcijama</p>
          </div>

          <form onSubmit={handleSubmit} className="px-6 py-6">
            <label className="block mb-2 text-sm font-medium text-gray-700">Korisničko ime</label>
            <input
              value={korisnickoIme}
              onChange={(e) => setKorisnickoIme(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Unesi korisničko ime"
              required
            />

            <label className="block mb-2 text-sm font-medium text-gray-700">Lozinka</label>
            <input
              value={lozinka}
              onChange={(e) => setLozinka(e.target.value)}
              type="password"
              className="w-full p-3 rounded-lg border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Lozinka"
              required
            />

            <label className="block mb-2 text-sm font-medium text-gray-700">Uloga</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "ADMIN" | "USER")}
              className="w-full p-3 rounded-lg border border-gray-200 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow hover:scale-[1.01] transition-transform"
            >
              Prijavi se
            </button>

            <div className="mt-4 text-center text-sm text-gray-500">
              Nemate nalog? <span className="font-medium text-purple-600">Registruj se</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};