import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3B0764 0%, #7E22CE 50%, #D946EF 100%)",
          borderRadius: "8px",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cloud */}
          <path
            d="M 40 56 C 34 56 30 51 30 45 C 30 39.5 33.8 35.2 39 34.2 C 40.5 27.5 46.5 22.5 53.5 22.5 C 61.5 22.5 68 28.5 68.8 36.3 C 72.8 37.5 75.5 41.2 75.5 45.5 C 75.5 51 71 56 65 56 Z"
            fill="#FFFFFF"
            opacity="0.9"
          />
          {/* Cart handle */}
          <path
            d="M 12 24 H 24 C 28 24 30.5 26.5 32 30 L 40 54 C 41.5 58 44 60 49 60 H 72 C 75 60 77 62 77 65 C 77 68 75 70 72 70 H 45 C 37 70 33 66 30 58 L 23 37 H 12 Z"
            fill="#FFFFFF"
          />
          {/* Wheels */}
          <circle cx="43" cy="78" r="7" fill="#FFFFFF" />
          <circle cx="68" cy="78" r="7" fill="#FFFFFF" />
          {/* Arrow */}
          <path
            d="M 33 55 C 48 55 68 46 80 28"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path d="M 69 16 L 89 15 L 87 35 L 78 27 Z" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
