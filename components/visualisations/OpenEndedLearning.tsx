"use client";

const trajectories = [
  {
    id: "exploration",
    path: "M 65 300 C 130 290, 155 210, 225 225 S 325 170, 390 125",
    color: "#2DD4BF",
    delay: "0s",
  },
  {
    id: "discovery-a",
    path: "M 225 225 C 260 265, 315 290, 425 255",
    color: "#A78BFA",
    delay: "1.2s",
  },
  {
    id: "discovery-b",
    path: "M 225 225 C 250 170, 300 110, 445 75",
    color: "#FB806C",
    delay: "1.8s",
  },
  {
    id: "discovery-c",
    path: "M 310 185 C 350 205, 405 195, 475 165",
    color: "#67E8F9",
    delay: "2.4s",
  },
];

export default function OpenEndedLearning() {
  return (
    <div
      className="relative w-full overflow-hidden"
      role="img"
      aria-label="Abstract visualization of open-ended learning, showing exploratory trajectories branching toward multiple discoveries."
    >
      <svg
        viewBox="0 0 540 380"
        className="h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="discoveryGlow">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Regions of exploration */}
        <ellipse
          cx="390"
          cy="125"
          rx="105"
          ry="85"
          fill="url(#discoveryGlow)"
        />

        <g
          fill="none"
          stroke="#64748B"
          strokeWidth="1"
          opacity="0.25"
        >
          <ellipse cx="390" cy="125" rx="65" ry="42" />
          <ellipse cx="390" cy="125" rx="95" ry="65" />
          <ellipse cx="390" cy="125" rx="125" ry="88" />
        </g>

        {/* Animated trajectories */}
        {trajectories.map((trajectory) => (
          <path
            key={trajectory.id}
            d={trajectory.path}
            fill="none"
            stroke={trajectory.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{
              animation: `drawTrajectory 4s ease-in-out ${trajectory.delay} infinite alternate`,
            }}
          />
        ))}

        {/* State markers */}
        <g>
          <circle cx="65" cy="300" r="5" fill="#2DD4BF" />
          <circle cx="225" cy="225" r="6" fill="#FFFFFF" />
          <circle cx="390" cy="125" r="6" fill="#2DD4BF" />
          <circle cx="425" cy="255" r="6" fill="#A78BFA" />
          <circle cx="445" cy="75" r="6" fill="#FB806C" />
        </g>
      </svg>

      <style jsx>{`
        @keyframes drawTrajectory {
          0% {
            stroke-dashoffset: 1;
            opacity: 0.2;
          }

          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          path {
            animation: none !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}