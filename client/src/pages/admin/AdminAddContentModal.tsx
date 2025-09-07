 import React, { useState } from "react";
import type { ContentDto } from "../../types/ContentDto";

interface Episode {
  season: number;
  episode: number;
  title: string;
  description: string;
  cover_url?: string;
}

interface AdminAddContentModalProps {
  onClose: () => void;
  nextId: number;
  onAddContent: (newContent: ContentDto, episodes?: Episode[]) => void;
}

export const AdminAddContentModal: React.FC<AdminAddContentModalProps> = ({
  onClose,
  nextId,
  onAddContent,
}) => {
  const [type, setType] = useState<"movie" | "series">("movie");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cover_url, setCoverUrl] = useState("");
  const [genre_id, setGenreId] = useState<number | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  const handleAddEpisode = () => {
    setEpisodes((prev) => [
      ...prev,
      { season: 1, episode: prev.length + 1, title: "", description: "" },
    ]);
  };

  const handleEpisodeChange = (
    index: number,
    field: keyof Episode,
    value: string | number
  ) => {
    setEpisodes((prev) =>
      prev.map((ep, i) => (i === index ? { ...ep, [field]: value } : ep))
    );
  };

  const handleAddContent = () => {
    const newContent: ContentDto = {
      id: nextId,
      type,
      title,
      description,
      cover_url,
      genre_id,
      avgRating: 0,
    };
    onAddContent(newContent, type === "series" ? episodes : undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-purple-500 bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-xl animate-fade-in">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">
          Dodaj novi sadržaj
        </h2>

        <label className="block mb-3">
          Tip:
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "movie" | "series")}
            className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-purple-400"
          >
            <option value="movie">Film</option>
            <option value="series">Serija</option>
          </select>
        </label>

        <label className="block mb-3">
          Naziv:
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-purple-400"
          />
        </label>

        <label className="block mb-3">
          Opis:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-purple-400"
          />
        </label>

        <label className="block mb-3">
          Cover URL:
          <input
            value={cover_url}
            onChange={(e) => setCoverUrl(e.target.value)}
            className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-purple-400"
          />
        </label>

        <label className="block mb-4">
          Žanr:
          <select
            value={genre_id ?? ""}
            onChange={(e) =>
              setGenreId(e.target.value ? Number(e.target.value) : null)
            }
            className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-purple-400"
          >
            <option value="">Izaberi žanr</option>
            <option value={1}>Akcija</option>
            <option value={2}>Sci-Fi</option>
            <option value={3}>Drama</option>
          </select>
        </label>

        {type === "series" && (
          <div className="mb-4">
            <h3 className="font-semibold mb-2 text-purple-600">Epizode</h3>
            {episodes.map((ep, index) => (
              <div
                key={index}
                className="border rounded-lg p-2 mb-2 bg-purple-50"
              >
                <div className="flex gap-2 mb-1">
                  <input
                    type="number"
                    value={ep.season}
                    onChange={(e) =>
                      handleEpisodeChange(index, "season", Number(e.target.value))
                    }
                    className="w-20 p-1 border rounded"
                    placeholder="Sezona"
                  />
                  <input
                    type="number"
                    value={ep.episode}
                    onChange={(e) =>
                      handleEpisodeChange(
                        index,
                        "episode",
                        Number(e.target.value)
                      )
                    }
                    className="w-20 p-1 border rounded"
                    placeholder="Epizoda"
                  />
                </div>
                <input
                  value={ep.title}
                  onChange={(e) => handleEpisodeChange(index, "title", e.target.value)}
                  className="w-full p-1 border rounded mb-1"
                  placeholder="Naziv epizode"
                />
                <textarea
                  value={ep.description}
                  onChange={(e) =>
                    handleEpisodeChange(index, "description", e.target.value)
                  }
                  className="w-full p-1 border rounded"
                  placeholder="Opis epizode"
                />
              </div>
            ))}
            <button
              onClick={handleAddEpisode}
              className="px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700"
            >
              Dodaj epizodu
            </button>
          </div>
        )}

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Otkaži
          </button>
          <button
            onClick={handleAddContent}
            className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
          >
            Dodaj
          </button>
        </div>
      </div>
    </div>
  );
}