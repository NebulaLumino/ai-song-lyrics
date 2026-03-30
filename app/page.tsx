"use client";

import { useState } from "react";

export default function Home() {
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");
  const [theme, setTheme] = useState("");
  const [firstLine, setFirstLine] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ genre, mood, theme, firstLine }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Error generating response.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-[hsl(120,70%,45%)]">Song Lyrics Generator</h1>
            <p className="text-gray-400">Create original song lyrics with AI</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 space-y-4 border border-gray-700">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Genre</label>
              <input
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(120,70%,45%)]"
                placeholder="Indie Rock, R&B, Country"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Mood</label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(120,70%,45%)]"
                placeholder="Upbeat, melancholic, hopeful"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Theme</label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(120,70%,45%)]"
                placeholder="Love, loss, self-discovery, rebellion"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Optional First Line</label>
              <input
                type="text"
                value={firstLine}
                onChange={(e) => setFirstLine(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(120,70%,45%)]"
                placeholder="Leave empty for AI to generate"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[hsl(120,70%,45%)] hover:bg-[hsl(120,70%,38%)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {loading ? "Generating..." : "Generate Lyrics"}
            </button>
          </form>

          {result && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold text-[hsl(120,70%,45%)] mb-3">Song Lyrics</h2>
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono">{result}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
