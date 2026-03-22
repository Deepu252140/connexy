@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --void: #07070d;
  --surface: #0e0e1a;
  --panel: #13131f;
  --border: #1e1e30;
  --cyan: #00d4ff;
  --violet: #8b5cf6;
  --muted: #6b6b8a;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--void);
  color: #e8e8f0;
  font-family: 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--void); }
::-webkit-scrollbar-thumb { background: #2a2a40; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--violet); }

/* Selection */
::selection { background: rgba(139,92,246,0.3); color: #fff; }

/* Glass card base */
@layer components {
  .glass {
    background: linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.06);
  }

  .glass-hover {
    @apply glass transition-all duration-300;
  }
  .glass-hover:hover {
    border-color: rgba(0,212,255,0.2);
    box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,212,255,0.1);
    transform: translateY(-2px);
  }

  .gradient-text {
    background: linear-gradient(135deg, #00d4ff 0%, #8b5cf6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .btn-primary {
    background: linear-gradient(135deg, #00d4ff 0%, #8b5cf6 100%);
    color: white;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    border-radius: 12px;
    padding: 12px 28px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #33ddff 0%, #a78bfa 100%);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .btn-primary:hover::before { opacity: 1; }
  .btn-primary:hover {
    box-shadow: 0 0 24px rgba(0,212,255,0.4), 0 0 60px rgba(139,92,246,0.2);
    transform: translateY(-1px);
  }
  .btn-primary:active { transform: translateY(0px); }

  .btn-ghost {
    background: rgba(255,255,255,0.04);
    color: #c8c8e0;
    font-family: 'Syne', sans-serif;
    font-weight: 500;
    border-radius: 12px;
    padding: 12px 28px;
    border: 1px solid rgba(255,255,255,0.08);
    transition: all 0.3s ease;
  }
  .btn-ghost:hover {
    background: rgba(255,255,255,0.08);
    border-color: rgba(0,212,255,0.2);
    color: #fff;
  }

  .interest-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.25s ease;
    user-select: none;
  }
  .interest-tag:hover {
    border-color: rgba(0,212,255,0.3);
    color: #fff;
    background: rgba(0,212,255,0.06);
  }
  .interest-tag.active {
    border-color: var(--cyan);
    color: var(--cyan);
    background: rgba(0,212,255,0.1);
    box-shadow: 0 0 12px rgba(0,212,255,0.2);
  }

  .avatar-ring {
    border: 2px solid transparent;
    background: linear-gradient(var(--panel), var(--panel)) padding-box,
                linear-gradient(135deg, #00d4ff, #8b5cf6) border-box;
  }
}

/* Noise overlay */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9999;
  opacity: 0.4;
}

/* Animations with delay utility */
.anim-delay-100 { animation-delay: 100ms; }
.anim-delay-200 { animation-delay: 200ms; }
.anim-delay-300 { animation-delay: 300ms; }
.anim-delay-400 { animation-delay: 400ms; }
.anim-delay-500 { animation-delay: 500ms; }
.anim-delay-600 { animation-delay: 600ms; }
.opacity-0-init { opacity: 0; }
