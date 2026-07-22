import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

export function Logo({
  className = "",
  showText = true,
  size = "md",
  animated = true,
}: LogoProps) {
  const sizeClasses = {
    sm: { icon: "h-7 w-7", text: "text-lg" },
    md: { icon: "h-9 w-9", text: "text-xl" },
    lg: { icon: "h-12 w-12", text: "text-3xl" },
    xl: { icon: "h-16 w-16", text: "text-4xl" },
  }[size];

  return (
    <div className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className={`relative flex shrink-0 items-center justify-center transition-transform duration-300 ${animated ? "group-hover:scale-105" : ""}`}>
        {/* Precise SVG matching the exact user logo: Shopping Cart + Nimbus Cloud + Growth Arrow */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`shrink-0 ${sizeClasses.icon} drop-shadow-sm transition-all duration-300 group-hover:drop-shadow-md`}
        >
          <defs>
            {/* Exact Linear Gradient from deep violet bottom-left to bright fuchsia-magenta top-right */}
            <linearGradient
              id="nimbus-cart-grad"
              x1="10"
              y1="90"
              x2="90"
              y2="10"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3B0764" />
              <stop offset="25%" stopColor="#581C87" />
              <stop offset="50%" stopColor="#7E22CE" />
              <stop offset="75%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#D946EF" />
            </linearGradient>

            {/* Glowing filter for hover state */}
            <filter id="nimbus-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Group container */}
          <g>
            {/* 1. CLOUD inside cart */}
            <path
              d="M 40 56 
                 C 34 56 30 51 30 45 
                 C 30 39.5 33.8 35.2 39 34.2 
                 C 40.5 27.5 46.5 22.5 53.5 22.5 
                 C 61.5 22.5 68 28.5 68.8 36.3 
                 C 72.8 37.5 75.5 41.2 75.5 45.5 
                 C 75.5 51 71 56 65 56 
                 Z"
              fill="url(#nimbus-cart-grad)"
              opacity="0.95"
            />

            {/* 2. SHOPPING CART HANDLE & FRAME */}
            {/* Cart handle bar */}
            <path
              d="M 12 24 
                 H 24 
                 C 28 24 30.5 26.5 32 30 
                 L 40 54 
                 C 41.5 58 44 60 49 60 
                 H 72 
                 C 75 60 77 62 77 65 
                 C 77 68 75 70 72 70 
                 H 45 
                 C 37 70 33 66 30 58 
                 L 23 37 
                 H 12 
                 C 9 37 7 34 7 30.5 
                 C 7 27 9 24 12 24 
                 Z"
              fill="url(#nimbus-cart-grad)"
            />

            {/* 3. CART WHEELS */}
            {/* Left wheel */}
            <circle cx="43" cy="78" r="7" fill="url(#nimbus-cart-grad)" />
            <circle cx="43" cy="78" r="3.2" fill="#FFFFFF" className="dark:fill-slate-950" />

            {/* Right wheel */}
            <circle cx="68" cy="78" r="7" fill="url(#nimbus-cart-grad)" />
            <circle cx="68" cy="78" r="3.2" fill="#FFFFFF" className="dark:fill-slate-950" />

            {/* 4. UPWARD SWOOSH ARROW */}
            {/* Curving growth ribbon */}
            <path
              d="M 33 55 
                 C 48 55 68 46 80 28"
              stroke="url(#nimbus-cart-grad)"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Arrow Head */}
            <path
              d="M 69 16 
                 L 89 15 
                 L 87 35 
                 L 78 27 
                 Z"
              fill="url(#nimbus-cart-grad)"
              stroke="url(#nimbus-cart-grad)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-black tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800 bg-clip-text text-transparent dark:from-white dark:via-slate-100 dark:to-indigo-200 ${sizeClasses.text}`}>
            Nimbus
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Commerce
          </span>
        </div>
      )}
    </div>
  );
}
