"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { INTERESTS } from "@/lib/data";
import { ArrowRight, Check } from "lucide-react";

export default function InterestsPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const router = useRouter();

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const canContinue = selected.size >= 2;

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      {/* BG */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-2xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs mb-6"
            style={{
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.25)",
              color: "#a78bfa",
            }}
          >
            Step 1 of 2
          </div>
          <h1
            className="text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            What are you
            <br />
            <span className="gradient-text">into?</span>
          </h1>
          <p className="text-[#7070a0] text-lg">
            Pick at least 2 interests to discover people who share your passions.
          </p>
        </div>

        {/* Interest Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {INTERESTS.map((interest, i) => {
            const active = selected.has(interest.id);
            return (
              <button
                key={interest.id}
                onClick={() => toggle(interest.id)}
                className="relative group text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer"
                style={{
                  animationDelay: `${i * 50}ms`,
                  background: active
                    ? "linear-gradient(135deg, rgba(0,212,255,0.12) 0%, rgba(139,92,246,0.12) 100%)"
                    : "rgba(255,255,255,0.03)",
                  border: active
                    ? "1px solid rgba(0,212,255,0.35)"
                    : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: active ? "0 0 20px rgba(0,212,255,0.1)" : "none",
                  transform: active ? "scale(1.02)" : "scale(1)",
                }}
              >
                {/* Check icon */}
                <div
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, #00d4ff, #8b5cf6)"
                      : "rgba(255,255,255,0.06)",
                    opacity: active ? 1 : 0,
                    transform: active ? "scale(1)" : "scale(0.5)",
                  }}
                >
                  <Check size={11} className="text-white" strokeWidth={3} />
                </div>

                {/* Content */}
                <div className="text-2xl mb-2">{interest.emoji}</div>
                <div
                  className="font-semibold text-sm transition-colors duration-200"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    color: active ? "#e8e8f5" : "#9090b0",
                  }}
                >
                  {interest.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Counter */}
        <div className="text-center mb-8">
          <span className="text-sm" style={{ color: selected.size >= 2 ? "#00d4ff" : "#4a4a6a" }}>
            {selected.size === 0 && "Select at least 2 interests"}
            {selected.size === 1 && "Select 1 more to continue"}
            {selected.size >= 2 && `${selected.size} selected — looking great!`}
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={() => canContinue && router.push("/discover")}
          disabled={!canContinue}
          className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base transition-all duration-300"
          style={{
            opacity: canContinue ? 1 : 0.35,
            cursor: canContinue ? "pointer" : "not-allowed",
          }}
        >
          Find My People
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
