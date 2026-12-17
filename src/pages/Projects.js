import React from "react";

const projects = [
  {
    title: "Restaurant Web App",
    stack: "MERN",
    desc: "Full-stack menu, orders, reservations with real-time order tracking.",
  },
  {
    title: "Coffee Shop App",
    stack: "MERN",
    desc: "Order system, customer profiles, online payments & MongoDB APIs.",
  },
  {
    title: "Snack Game",
    stack: "Java",
    desc: "2D game with movement, collision & 60fps smooth gameplay.",
  },
  {
    title: "Bank Management System",
    stack: "PHP / MySQL",
    desc: "Secure banking operations: deposits, withdrawals, history.",
  },
  {
    title: "CRUD Application",
    stack: "PHP / MySQL",
    desc: "Create-read-update-delete + advanced search & validation.",
  },
  {
    title: "Café Management System",
    stack: "Java",
    desc: "Order processing & bill generation with 80% error reduction.",
  },
];

const Projects = (props) => {
  const isDark = props.mode === "dark";

  const bg = isDark ? "#08080F" : "#FAFAFC";
  const panel = isDark ? "#13131E" : "#FFFFFF";
  const panelAlt = isDark ? "#191927" : "#F3F3F9";
  const border = isDark ? "#232336" : "#E6E6F0";
  const text = isDark ? "#F5F5FA" : "#111118";
  const muted = isDark ? "#9C9CB4" : "#5C5C74";
  const indigo = "#6366F1";
  const violet = "#8B5CF6";

  const display = "'Space Grotesk', sans-serif";
  const body = "'Inter', sans-serif";

  return (
    <div
      style={{
        backgroundColor: bg,
        color: text,
        fontFamily: body,
        backgroundImage: `radial-gradient(${border} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
      className="min-h-screen px-4 sm:px-10 py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

        .gradient-text {
          background: linear-gradient(90deg, ${indigo}, ${violet});
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .project-card {
          position: relative;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 44px -22px rgba(99, 102, 241, 0.45);
        }

        /* SVG border tracer */
        .border-trace-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 5;
          overflow: visible;
        }

        .border-trace-rect {
          fill: none;
          stroke: url(#borderGrad);
          stroke-width: 2.5;
          stroke-linecap: round;
          /* pathLength="100" lets us animate strictly from 0 to 100% regardless of card size */
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          transition: stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .project-card:hover .border-trace-rect {
          stroke-dashoffset: 0;
        }

        .card-arrow {
          transition: transform 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }

        .project-card:hover .card-arrow {
          transform: translate(3px, -3px);
          color: ${indigo};
          border-color: ${indigo};
        }

        .card-index {
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .project-card:hover .card-index {
          color: ${indigo};
          transform: translateY(-2px);
        }
      `}</style>

      {/* Shared SVG gradient definition */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={indigo} />
            <stop offset="100%" stopColor={violet} />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12"
          style={{ borderBottom: `1px solid ${border}` }}
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span
                className="w-6 h-[2px] rounded-full"
                style={{ background: `linear-gradient(90deg, ${indigo}, ${violet})` }}
              />
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: indigo }}
              >
                Selected Work
              </p>
            </div>
            <h2
              className="gradient-text text-4xl sm:text-5xl font-bold leading-tight"
              style={{ fontFamily: display }}
            >
              Projects
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: panel,
              border: `1px solid ${border}`,
              color: muted,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: violet }}
            />
            <span>{String(projects.length).padStart(2, "0")} Featured Builds</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, index) => {
            const stackItems = p.stack.split("/").map((s) => s.trim());

            return (
              <article
                key={index}
                className="project-card flex flex-col justify-between p-7 rounded-2xl overflow-hidden"
                style={{
                  backgroundColor: panel,
                  border: `1px solid ${border}`,
                }}
              >
                {/* Animated perimeter border SVG */}
                <svg className="border-trace-svg" aria-hidden="true">
                  <rect
                    className="border-trace-rect"
                    x="1"
                    y="1"
                    width="calc(100% - 2px)"
                    height="calc(100% - 2px)"
                    rx="15"
                    ry="15"
                    pathLength="100"
                  />
                </svg>

                {/* Decorative corner glow */}
                <div
                  className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-20 blur-2xl"
                  style={{
                    background: `radial-gradient(circle, ${violet}, transparent 70%)`,
                  }}
                />

                {/* Top row: Index + Stack chips */}
                <div
                  className="relative flex items-start justify-between gap-3 mb-8"
                  style={{ zIndex: 1 }}
                >
                  <span
                    className="card-index text-xs font-bold tracking-widest px-2.5 py-1 rounded-md"
                    style={{
                      fontFamily: display,
                      backgroundColor: panelAlt,
                      color: muted,
                      border: `1px solid ${border}`,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex flex-wrap justify-end gap-1.5">
                    {stackItems.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                        style={{
                          backgroundColor: panelAlt,
                          color: violet,
                          border: `1px solid ${border}`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Middle: Title & Description */}
                <div className="relative flex-1" style={{ zIndex: 1 }}>
                  <h3
                    className="text-xl font-bold leading-snug tracking-tight"
                    style={{ fontFamily: display, color: text }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: muted }}
                  >
                    {p.desc}
                  </p>
                </div>

                {/* Bottom Footer */}
                <div
                  className="relative flex items-center justify-between pt-5 mt-7"
                  style={{ borderTop: `1px dashed ${border}`, zIndex: 1 }}
                >
                  <span
                    className="text-xs font-medium tracking-wide"
                    style={{ color: muted }}
                  >
                    Case Study
                  </span>

                  <span
                    className="card-arrow w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      backgroundColor: panelAlt,
                      color: text,
                      border: `1px solid ${border}`,
                    }}
                  >
                    ↗
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
