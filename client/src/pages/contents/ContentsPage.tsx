 import React, { useState, useEffect } from "react";
import type { ContentDto } from "../../types/ContentDto";
import { AdminAddContentModal } from "../admin/AdminAddContentModal";

interface ContentsPageProps {
  user: { username: string; role: string } | null;
}

const genreMap: Record<number, string> = {
  1: "Akcija",
  2: "Sci-Fi",
  3: "Drama",
};

export const ContentsPage: React.FC<ContentsPageProps> = ({ user }) => {
  const [contents, setContents] = useState<ContentDto[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"titleAsc" | "titleDesc" | "ratingDesc" | "ratingAsc">("titleAsc");
  const [userRatings, setUserRatings] = useState<Record<number, number>>({});
  const [showAdminModal, setShowAdminModal] = useState(false);

  useEffect(() => {
    const data: ContentDto[] = [
      { id: 1, type: "movie", title: "Batman", description: "Batman se bori protiv kriminalaca u Gothamu.", cover_url: "/images/Batman_Infobox.jpg", genre_id: 1, avgRating: 9 },
      { id: 2, type: "movie", title: "Inception", description: "Dom Cobb je lopov sa sposobnošću da ulazi u snove i krade tajne.", cover_url: "/images/Inception_ver3.jpg", genre_id: 2, avgRating: 8 },
      { id: 3, type: "movie", title: "The Dark Knight", description: "Batman se suočava sa Jokerom u epskoj borbi za Gotham.", cover_url: "/images/The_Dark_Knight.jpg", genre_id: 1, avgRating: 9 },
      { id: 4, type: "movie", title: "Interstellar", description: "Tim istražuje svemir kako bi spasili čovečanstvo.", cover_url: "/images/Interstellar_film_poster.jpg", genre_id: 2, avgRating: 9 },
      { id: 5, type: "movie", title: "The Matrix", description: "Neo otkriva stvarnost simuliranog sveta.", cover_url: "/images/the-matrix-1999-the-matrix-movie-poster-keanu-reeves-2K4TMJ5.jpg", genre_id: 2, avgRating: 8 },
      { id: 6, type: "movie", title: "Gladiator", description: "Rimski general postaje borac za pravdu.", cover_url: "/images/Gladiator_ver1.jpg", genre_id: 1, avgRating: 9 },
      { id: 7, type: "movie", title: "The Shawshank Redemption", description: "Priča o nadi i prijateljstvu u zatvoru.", cover_url: "/images/ShawshankRedemptionMoviePoster.jpg", genre_id: 3, avgRating: 10 },
      { id: 8, type: "movie", title: "Forrest Gump", description: "Neobična životna priča Forresta Gumpa.", cover_url: "/images/Forrest_Gump_poster.jpg", genre_id: 3, avgRating: 8 },
      { id: 9, type: "movie", title: "The Godfather", description: "Priča o porodici Corleone i mafiji.", cover_url: "/images/Godfather_ver1.jpg", genre_id: 3, avgRating: 10 },
      { id: 10, type: "series", title: "Breaking Bad", description: "Profesor hemije postaje producent metamfetamina.", cover_url: "/images/Breaking_Bad_title_card.png", genre_id: 3, avgRating: 9 },
      { id: 11, type: "series", title: "Stranger Things", description: "Deca otkrivaju tajne u svom malom gradu.", cover_url: "/images/Stranger-Things-Logo.png", genre_id: 3, avgRating: 8 },
      { id: 12, type: "series", title: "Game of Thrones", description: "Borba za prevlast nad Sedam kraljevstava.", cover_url: "/images/WEB-READY_Arts_Game-Of-Thrones_Garrett-Klausner-900x506.jpg", genre_id: 1, avgRating: 9 },
    ];
    setContents(data);
  }, []);

  const filtered = contents
    .filter(c => c.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case "titleAsc": return a.title.localeCompare(b.title);
        case "titleDesc": return b.title.localeCompare(a.title);
        case "ratingAsc": return (a.avgRating ?? 0) - (b.avgRating ?? 0);
        case "ratingDesc": return (b.avgRating ?? 0) - (a.avgRating ?? 0);
        default: return 0;
      }
    });

  const handleUserRate = (contentId: number, value: number) => {
    if (!user) return;
    if (value < 1 || value > 10) return;
    setUserRatings(prev => ({ ...prev, [contentId]: value }));
    setContents(prev => prev.map(p => p.id === contentId ? { ...p, avgRating: value } : p));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-extrabold text-purple-800">🎥 ScreenTime</h1>

        <div className="flex items-center gap-3">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pretraži po naslovu..."
            className="p-2 rounded-lg border border-gray-200 shadow-sm"
          />

          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="p-2 rounded-lg border border-gray-200">
            <option value="titleAsc">Sortiraj po naslovu: Rastuće</option>
            <option value="titleDesc">Sortiraj po naslovu: Opadajuće</option>
            <option value="ratingDesc">Sortiraj po oceni: Najviše</option>
            <option value="ratingAsc">Sortiraj po oceni: Najniže</option>
          </select>
        </div>
      </div>

      {/* Dugme za admina */}
      {user?.role?.toLowerCase() === "admin" && (
        <div className="mb-6">
          <button
            onClick={() => setShowAdminModal(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            Dodaj novi sadržaj
          </button>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(content => (
          <article key={content.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition">
            <div className="relative">
              {content.cover_url ? (
                <img src={content.cover_url} alt={content.title} className="w-full h-56 object-cover" />
              ) : (
                <div className="w-full h-56 bg-gray-100 flex items-center justify-center text-gray-400">🎬 Nema slike</div>
              )}

              <span className="absolute left-4 top-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                {content.type === "movie" ? "Film" : "Serija"}
              </span>

              <div className="absolute right-4 top-4">
                <div className="flex items-center gap-2">
                  <div className="relative inline-flex items-center px-3 py-1 rounded-full bg-yellow-100/90">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping-slow absolute -left-2 -top-1 opacity-80" />
                    <svg className="w-4 h-4 text-yellow-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M12 .587l3.668 7.431L23.4 9.75l-5.6 5.457L19.336 24 12 19.897 4.664 24l1.536-8.793L0.6 9.75l7.732-1.732L12 .587z" />
                    </svg>
                    <span className="ml-1 text-sm font-semibold text-yellow-700">{content.avgRating ?? "—"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-xl font-bold mb-2 text-gray-900">{content.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{content.description}</p>
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">Žanr: {content.genre_id ? genreMap[content.genre_id] : "N/A"}</div>

                {user ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={userRatings[content.id] ?? ""}
                      onChange={e => handleUserRate(content.id, Number(e.target.value))}
                      className="w-20 p-2 rounded border border-gray-200"
                      placeholder="1-10"
                    />
                    <button
                      onClick={() => handleUserRate(content.id, Number(userRatings[content.id] ?? (content.avgRating ?? 0)))}
                      className="px-3 py-2 bg-purple-600 text-white rounded-lg"
                    >
                      Sačuvaj
                    </button>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 italic">Prijavi se da ocenjuješ</div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Admin modal */}
      {showAdminModal && user?.role?.toLowerCase() === "admin" && (
        <AdminAddContentModal
          nextId={contents.length + 1}
          onClose={() => setShowAdminModal(false)}
          onAddContent={(newContent) => {
            setContents(prev => [...prev, newContent]);
            setShowAdminModal(false);
          }}
        />
      )}
    </div>
  );
}