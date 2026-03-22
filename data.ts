import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <div
          className="text-8xl font-extrabold gradient-text mb-4"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          404
        </div>
        <h2
          className="text-2xl font-bold text-white mb-3"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          This person doesn't exist... yet.
        </h2>
        <p className="text-[#6b6b8a] mb-8">
          Maybe they're still signing up. Check back soon.
        </p>
        <Link href="/discover">
          <button className="btn-primary py-3 px-8">
            Back to Discover
          </button>
        </Link>
      </div>
    </div>
  );
}
