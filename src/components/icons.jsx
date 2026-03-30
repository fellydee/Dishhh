export function renderNavIcon(type, active) {
  const stroke = active ? "#A8FF3E" : "#555";
  const fill = active ? "#A8FF3E" : "none";

  if (type === "grid") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        {[2, 12].flatMap((x) =>
          [2, 12].map((y) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="8"
              height="8"
              rx="2.5"
              stroke={active ? undefined : stroke}
              fill={active ? fill : undefined}
              strokeWidth="1.6"
            />
          )),
        )}
      </svg>
    );
  }

  if (type === "search") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="10" cy="10" r="7" stroke={stroke} strokeWidth="1.6" />
        <path d="M16 16l3.5 3.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "activity") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 19s-8-6-8-11a8 8 0 0 1 16 0c0 5-8 11-8 11z" stroke={stroke} strokeWidth="1.6" />
        <circle cx="11" cy="8" r="2.5" stroke={stroke} strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="7.5" r="4" stroke={stroke} strokeWidth="1.6" />
      <path d="M3 19c0-4 3.6-7 8-7s8 3 8 7" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M10 2a6 6 0 0 0-6 6v3L2 13h16l-2-2V8a6 6 0 0 0-6-6z" stroke="#aaa" strokeWidth="1.4" />
      <path d="M7.5 15.5a2.5 2.5 0 0 0 5 0" stroke="#aaa" strokeWidth="1.4" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="9" cy="9" r="6" stroke="#555" strokeWidth="1.6" />
      <path d="M14 14l3.5 3.5" stroke="#555" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CameraIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="#555" strokeWidth="1.5" />
      <circle cx="12" cy="13" r="4" stroke="#555" strokeWidth="1.5" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M15 8l-5-5-5 5M10 3v10" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 14v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BookmarkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path d="M3 2h10a1 1 0 0 1 1 1v11l-6-3-6 3V3a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1 6h10M6 1l5 5-5 5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PlusCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="#A8FF3E" strokeWidth="1.4" />
      <path d="M8 5v6M5 8h6" stroke="#A8FF3E" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="play-icon">
      <path d="M6 4l6 4-6 4V4z" fill="#BF5FFF" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M10 3L5 8l5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CreateIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 4v14M4 11h14" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
