"use client";

import { useState } from "react";
import { USERS, INTERESTS } from "@/lib/data";
import { UserCard } from "@/components/UserCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filtered = USERS.filter((u) => {
    const matchesQuery =
      !query ||
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.bio.toLowerCase().includes(query.toLowerCase()) ||
      u.interest.toLowerCase().includes(query.toLowerCase()) ||
      u.role.toLowerCase().includes(query.toLowerCase());

    const matchesFilter =
      !activeFilter ||
      u.interests.some((i) =>
        i.toLowerCase().includes(activeFilter.toLowerCase())
      );

    return matchesQuery && matchesFilter;
  });

  const filterInterests = INTERESTS.slice(0, 7);

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      {/* BG */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 70% 20%, rgba(0,212,255,0.07) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="mb-10">
          <h1
            className="text-4xl font-extrabold text-white mb-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Discover People
          </h1>
          <p className="text-[#6b6b8a]">
            {USERS.length} brilliant people waiting to connect
          </p>
        </div>

        {/* Search + Filters */}
        <div className="mb-8 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4a4a6a]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, role, or interest..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-sm text-white placeholder-[#4a4a6a] outline-none transition-all duration-200 focus:border-cyan-500/40"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(0,212,255,0.3)";
                e.target.style.boxShadow = "0 0 0 3px rgba(0,212,255,0.05)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.06)";
                e.target.style.boxShadow = "none";
              }}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4a4a6a] hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs text-[#4a4a6a] mr-1">
              <SlidersHorizontal size={13} />
              Filter:
            </div>
            {filterInterests.map((interest) => {
              const isActive = activeFilter === interest.label.split(" ")[0];
              return (
                <button
                  key={interest.id}
                  onClick={() =>
                    setActiveFilter(
                      isActive ? null : interest.label.split(" ")[0]
                    )
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all duration-200"
                  style={{
                    background: isActive
                      ? "rgba(0,212,255,0.12)"
                      : "rgba(255,255,255,0.04)",
                    border: isActive
                      ? "1px solid rgba(0,212,255,0.3)"
                      : "1px solid rgba(255,255,255,0.06)",
                    color: isActive ? "#00d4ff" : "#6b6b8a",
                  }}
                >
                  <span>{interest.emoji}</span>
                  {interest.label.split(" ")[0]}
                </button>
              );
            })}
            {activeFilter && (
              <button
                onClick={() => setActiveFilter(null)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-[#6b6b8a] hover:text-white transition-colors"
              >
                <X size={12} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-[#4a4a6a]">
            {filtered.length === 0
              ? "No results found"
              : `Showing ${filtered.length} ${filtered.length === 1 ? "person" : "people"}`}
          </span>
        </div>

        {/* Cards grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((user, i) => (
              <UserCard key={user.id} user={user} delay={i * 80} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3
              className="text-white font-bold text-xl mb-2"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              No results found
            </h3>
            <p className="text-[#6b6b8a] text-sm">
              Try a different search or remove filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
