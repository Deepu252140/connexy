"use client";

import { useState } from "react";
import Link from "next/link";
import { INTERESTS, USERS, AVATAR_COLORS } from "@/lib/data";
import { InterestTag } from "@/components/InterestTag";
import {
  Edit3,
  MapPin,
  Link2,
  Users,
  MessageSquare,
  Star,
  Settings,
  Camera,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";

const MY_INTERESTS = ["AI", "Coding", "Startups", "Design"];
const MY_CONNECTIONS = USERS.slice(0, 4);

export default function ProfilePage() {
  const [bio, setBio] = useState(
    "Building at the intersection of technology and human connection. Passionate about AI, great design, and products that actually matter. Currently exploring the future of professional networking."
  );
  const [editing, setEditing] = useState(false);
  const [tempBio, setTempBio] = useState(bio);

  const handleSaveBio = () => {
    setBio(tempBio);
    setEditing(false);
  };

  const myInterests = INTERESTS.filter((i) =>
    MY_INTERESTS.some((mi) => i.label.includes(mi) || mi.toLowerCase().includes(i.id))
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      {/* BG */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 20% 10%, rgba(0,212,255,0.08) 0%, transparent 55%)",
        }}
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Settings btn */}
        <div className="flex justify-end mb-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs text-[#6b6b8a] hover:text-white hover:bg-white/[0.04] transition-all border border-transparent hover:border-white/[0.06]">
            <Settings size={14} />
            Settings
          </button>
        </div>

        {/* Profile card */}
        <div
          className="rounded-3xl overflow-hidden mb-5"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Banner */}
          <div
            className="h-40 relative group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.25), rgba(139,92,246,0.35), rgba(0,212,255,0.1))",
            }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
              <Camera size={24} className="text-white/70" />
            </div>
          </div>

          <div className="px-8 pb-8">
            {/* Avatar + Edit */}
            <div className="flex items-end justify-between -mt-10 mb-5">
              <div className="relative group cursor-pointer">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-xl avatar-ring"
                  style={{
                    background: "linear-gradient(135deg, #00d4ff, #8b5cf6)",
                    border: "3px solid #0e0e1a",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  ME
                </div>
                <div className="absolute inset-0 rounded-2xl bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Camera size={16} className="text-white" />
                </div>
              </div>

              <button
                onClick={() => {
                  setEditing(true);
                  setTempBio(bio);
                }}
                className="flex items-center gap-2 btn-ghost text-sm py-2 px-4 mb-1"
              >
                <Edit3 size={14} />
                Edit Profile
              </button>
            </div>

            {/* Info */}
            <div className="mb-5">
              <h1
                className="text-3xl font-extrabold text-white mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                You
              </h1>
              <p className="text-[#8b5cf6] font-medium text-sm mb-3">Product Builder & Founder</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[#6b6b8a]">
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} />
                  San Francisco, CA
                </div>
                <div className="flex items-center gap-1.5">
                  <Link2 size={13} />
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    yourwebsite.com
                  </a>
                </div>
              </div>

              {/* Social */}
              <div className="flex items-center gap-3 mt-3">
                {[Twitter, Linkedin, Github].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4a4a6a] hover:text-white transition-all hover:bg-white/[0.05]"
                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-3 gap-4 mb-6 rounded-2xl p-4"
              style={{
                background: "rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              {[
                { label: "Connections", value: "347", icon: Users },
                { label: "Messages", value: "82", icon: MessageSquare },
                { label: "Following", value: "1.2K", icon: Star },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="text-center">
                  <div
                    className="text-2xl font-bold gradient-text mb-0.5"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {value}
                  </div>
                  <div className="text-xs text-[#4a4a6a] flex items-center justify-center gap-1">
                    <Icon size={11} />
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="mb-6">
              <h2
                className="text-xs font-semibold text-[#4a4a6a] uppercase tracking-widest mb-3"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                About
              </h2>

              {editing ? (
                <div>
                  <textarea
                    value={tempBio}
                    onChange={(e) => setTempBio(e.target.value)}
                    className="w-full rounded-xl p-4 text-sm text-white resize-none outline-none transition-all duration-200"
                    rows={4}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(0,212,255,0.3)",
                      fontFamily: "'DM Sans', sans-serif",
                      lineHeight: "1.6",
                    }}
                  />
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={handleSaveBio}
                      className="btn-primary text-sm py-2 px-5"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="btn-ghost text-sm py-2 px-5"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p
                  className="text-[#9090b0] text-sm leading-relaxed cursor-pointer hover:text-[#b0b0c8] transition-colors"
                  onClick={() => {
                    setEditing(true);
                    setTempBio(bio);
                  }}
                >
                  {bio}
                </p>
              )}
            </div>

            {/* Interests */}
            <div>
              <h2
                className="text-xs font-semibold text-[#4a4a6a] uppercase tracking-widest mb-3"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {myInterests.map((i) => (
                  <InterestTag key={i.id} label={i.label} emoji={i.emoji} size="sm" active />
                ))}
                <Link href="/interests">
                  <span
                    className="interest-tag text-xs px-3 py-1.5"
                    style={{ borderStyle: "dashed" }}
                  >
                    + Add more
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Connections */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-white font-bold text-base"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Connections
            </h2>
            <Link
              href="/discover"
              className="text-xs text-[#6b6b8a] hover:text-cyan-400 transition-colors"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {MY_CONNECTIONS.map((user) => {
              const colors = AVATAR_COLORS[user.avatar] || { bg: "from-cyan-500 to-violet-600" };
              return (
                <Link key={user.id} href={`/user/${user.handle}`}>
                  <div
                    className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/[0.03]"
                    style={{ border: "1px solid rgba(255,255,255,0.04)" }}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {user.avatar}
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-white text-sm font-semibold truncate"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {user.name}
                      </p>
                      <p className="text-[#6b6b8a] text-xs truncate">{user.role}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
