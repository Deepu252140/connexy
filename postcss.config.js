import { notFound } from "next/navigation";
import Link from "next/link";
import { getUserByHandle, AVATAR_COLORS, INTERESTS, USERS } from "@/lib/data";
import { MessageSquare, Users, MapPin, Briefcase, ArrowLeft, UserPlus } from "lucide-react";
import { InterestTag } from "@/components/InterestTag";

interface PageProps {
  params: { name: string };
}

export function generateStaticParams() {
  return USERS.map((u) => ({ name: u.handle }));
}

export default function UserProfilePage({ params }: PageProps) {
  const user = getUserByHandle(params.name);
  if (!user) notFound();

  const colors = AVATAR_COLORS[user.avatar] || { bg: "from-cyan-500 to-violet-600" };

  const userInterests = user.interests.map((label) => {
    const found = INTERESTS.find(
      (i) => i.label.includes(label) || label.toLowerCase().includes(i.id)
    );
    return { label, emoji: found?.emoji };
  });

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      {/* BG */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 10%, rgba(139,92,246,0.12) 0%, transparent 55%)",
        }}
      />

      <div className="max-w-2xl mx-auto relative">
        {/* Back */}
        <Link
          href="/discover"
          className="inline-flex items-center gap-2 text-sm text-[#6b6b8a] hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Discover
        </Link>

        {/* Profile card */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Banner */}
          <div
            className="h-36 relative"
            style={{
              background: `linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.3))`,
            }}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <div className="px-8 pb-8">
            {/* Avatar */}
            <div className="flex items-end justify-between -mt-8 mb-6">
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.bg} flex items-center justify-center text-white font-bold text-xl avatar-ring`}
                style={{ fontFamily: "'Syne', sans-serif", border: "3px solid #0e0e1a" }}
              >
                {user.avatar}
              </div>

              <div className="flex gap-2 mb-1">
                <Link href={`/chat/${user.handle}`}>
                  <button className="btn-ghost text-sm py-2 px-4 flex items-center gap-2">
                    <MessageSquare size={15} />
                    Message
                  </button>
                </Link>
                <button className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
                  <UserPlus size={15} />
                  Connect
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="mb-6">
              <h1
                className="text-3xl font-extrabold text-white mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {user.name}
              </h1>
              <div className="flex items-center gap-1.5 text-[#8b5cf6] font-medium text-sm mb-3">
                <Briefcase size={14} />
                {user.role}
              </div>

              <div className="flex items-center gap-4 text-sm text-[#6b6b8a]">
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} />
                  {user.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <Users size={13} />
                  {user.connections.toLocaleString()} connections
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/[0.05] mb-6" />

            {/* Bio */}
            <div className="mb-6">
              <h2
                className="text-xs font-semibold text-[#4a4a6a] uppercase tracking-widest mb-3"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                About
              </h2>
              <p className="text-[#9090b0] text-sm leading-relaxed">{user.bio}</p>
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
                {userInterests.map(({ label, emoji }) => (
                  <InterestTag key={label} label={label} emoji={emoji} size="sm" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Send message CTA */}
        <div
          className="mt-6 rounded-2xl p-6 flex items-center justify-between"
          style={{
            background: "linear-gradient(135deg, rgba(0,212,255,0.07) 0%, rgba(139,92,246,0.07) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div>
            <p
              className="text-white font-semibold text-sm"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Start a conversation
            </p>
            <p className="text-[#6b6b8a] text-xs mt-0.5">
              Reach out to {user.name.split(" ")[0]} directly
            </p>
          </div>
          <Link href={`/chat/${user.handle}`}>
            <button className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2">
              <MessageSquare size={14} />
              Send Message
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
