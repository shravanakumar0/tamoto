import React from 'react';

interface LeafArtProps {
  pattern: 'healthy' | 'early_blight' | 'late_blight' | 'bacterial_spot' | 'leaf_mold' | 'yellow_curl';
  className?: string;
  size?: number | string;
}

export const TomatoLeafArt: React.FC<LeafArtProps> = ({ pattern, className = "w-full h-full", size }) => {
  return (
    <div 
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950/20 via-neutral-900/10 to-emerald-900/30 dark:from-emerald-950/40 dark:via-neutral-950/60 dark:to-emerald-900/40 border border-emerald-500/20 shadow-inner ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Background radial gradient mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.15),transparent_70%)] pointer-events-none" />

      <svg
        viewBox="0 0 320 320"
        className="w-full h-full max-w-[280px] max-h-[280px] drop-shadow-md select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main Leaf Gradient */}
          <linearGradient id="leafGradHealthy" x1="60" y1="40" x2="260" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="45%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          <linearGradient id="leafGradEarlyBlight" x1="60" y1="40" x2="260" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="35%" stopColor="#15803d" />
            <stop offset="80%" stopColor="#166534" />
            <stop offset="100%" stopColor="#3f2e18" />
          </linearGradient>

          <linearGradient id="leafGradLateBlight" x1="60" y1="40" x2="260" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="40%" stopColor="#166534" />
            <stop offset="70%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#2e1065" />
          </linearGradient>

          <linearGradient id="leafGradYellowCurl" x1="60" y1="40" x2="260" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#eab308" />
            <stop offset="75%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Bullseye Gradient for Early Blight */}
          <radialGradient id="bullseyeGrad1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#291a0f" />
            <stop offset="30%" stopColor="#583112" />
            <stop offset="55%" stopColor="#291a0f" />
            <stop offset="75%" stopColor="#854d0e" />
            <stop offset="90%" stopColor="#eab308" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Water-soaked necrosis gradient */}
          <radialGradient id="waterSoaked" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#334155" />
            <stop offset="85%" stopColor="#64748b" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Stem / Petiole */}
        <path
          d="M 160 290 C 160 260, 160 210, 160 170 C 160 120, 160 60, 160 35"
          stroke="#064e3b"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Compound Tomato Leaflet - Terminal center leaf */}
        <path
          d="M 160 30 C 120 70, 95 100, 105 150 C 115 190, 140 210, 160 230 C 180 210, 205 190, 215 150 C 225 100, 200 70, 160 30 Z"
          fill={
            pattern === 'early_blight'
              ? 'url(#leafGradEarlyBlight)'
              : pattern === 'late_blight'
              ? 'url(#leafGradLateBlight)'
              : pattern === 'yellow_curl'
              ? 'url(#leafGradYellowCurl)'
              : 'url(#leafGradHealthy)'
          }
          stroke="#064e3b"
          strokeWidth="2"
        />

        {/* Left Sub-Leaflet */}
        <path
          d="M 155 170 C 125 160, 90 155, 60 175 C 45 190, 55 210, 80 220 C 105 228, 130 215, 155 185 Z"
          fill={
            pattern === 'early_blight'
              ? 'url(#leafGradEarlyBlight)'
              : pattern === 'yellow_curl'
              ? 'url(#leafGradYellowCurl)'
              : 'url(#leafGradHealthy)'
          }
          stroke="#064e3b"
          strokeWidth="1.5"
        />

        {/* Right Sub-Leaflet */}
        <path
          d="M 165 170 C 195 160, 230 155, 260 175 C 275 190, 265 210, 240 220 C 215 228, 190 215, 165 185 Z"
          fill={
            pattern === 'late_blight'
              ? 'url(#leafGradLateBlight)'
              : pattern === 'yellow_curl'
              ? 'url(#leafGradYellowCurl)'
              : 'url(#leafGradHealthy)'
          }
          stroke="#064e3b"
          strokeWidth="1.5"
        />

        {/* Serrated Margins Teeth Details */}
        <path
          d="M 160 30 L 152 45 L 145 42 L 138 58 L 129 56 L 122 75 L 112 76 L 108 98 L 98 105 L 102 125 L 94 135 L 104 150 L 100 165 L 112 180 L 125 195 L 140 210 L 160 230 L 180 210 L 195 195 L 208 180 L 220 165 L 216 150 L 226 135 L 218 125 L 222 105 L 212 98 L 208 76 L 198 75 L 191 56 L 182 58 L 175 42 L 168 45 Z"
          fill="none"
          stroke="rgba(6, 78, 59, 0.4)"
          strokeWidth="1.5"
        />

        {/* Leaf Venation Network */}
        <g stroke="rgba(209, 250, 229, 0.4)" strokeWidth="1.5" strokeLinecap="round">
          {/* Main vein */}
          <path d="M 160 40 L 160 225" />
          {/* Lateral veins */}
          <path d="M 160 70 C 145 65, 130 70, 115 85" />
          <path d="M 160 70 C 175 65, 190 70, 205 85" />
          <path d="M 160 105 C 140 98, 120 110, 105 130" />
          <path d="M 160 105 C 180 98, 200 110, 215 130" />
          <path d="M 160 145 C 140 140, 125 155, 110 175" />
          <path d="M 160 145 C 180 140, 195 155, 210 175" />
          <path d="M 160 185 C 150 185, 138 195, 130 205" />
          <path d="M 160 185 C 170 185, 182 195, 190 205" />
        </g>

        {/* SPECIFIC PATHOLOGY VISUAL PATTERNS */}

        {/* 1. EARLY BLIGHT (Concentric Target Bullseye Lesions) */}
        {pattern === 'early_blight' && (
          <g className="animate-pulse-glow">
            {/* Bullseye 1 */}
            <circle cx="140" cy="115" r="28" fill="url(#bullseyeGrad1)" />
            <circle cx="140" cy="115" r="18" stroke="#78350f" strokeWidth="2" fill="none" opacity="0.8" />
            <circle cx="140" cy="115" r="10" stroke="#451a03" strokeWidth="2" fill="none" opacity="0.9" />
            <circle cx="140" cy="115" r="4" fill="#1c0b02" />

            {/* Bullseye 2 */}
            <circle cx="180" cy="165" r="22" fill="url(#bullseyeGrad1)" />
            <circle cx="180" cy="165" r="14" stroke="#78350f" strokeWidth="1.5" fill="none" opacity="0.8" />
            <circle cx="180" cy="165" r="7" stroke="#451a03" strokeWidth="1.5" fill="none" opacity="0.9" />

            {/* Sub-leaflet spot */}
            <circle cx="85" cy="195" r="16" fill="url(#bullseyeGrad1)" />
            <circle cx="85" cy="195" r="9" stroke="#78350f" strokeWidth="1" fill="none" />
          </g>
        )}

        {/* 2. LATE BLIGHT (Water-soaked Dark Purplish-Brown Irregular Blotch with Downy Mildew edge) */}
        {pattern === 'late_blight' && (
          <g>
            {/* Massive collapsed necrotic zone */}
            <path
              d="M 125 70 C 160 60, 195 80, 205 120 C 215 155, 185 190, 145 185 C 115 180, 100 140, 110 100 Z"
              fill="url(#waterSoaked)"
            />
            <path
              d="M 135 85 C 165 75, 185 95, 190 125 C 195 150, 175 170, 150 165 C 125 160, 120 130, 125 105 Z"
              fill="#090d16"
              opacity="0.85"
            />
            {/* White/gray downy fungal margin on edge */}
            <path
              d="M 115 95 C 120 85, 140 80, 155 82 C 170 85, 190 100, 195 120"
              stroke="#e2e8f0"
              strokeWidth="2.5"
              strokeDasharray="2 3"
              strokeLinecap="round"
              opacity="0.8"
            />
            <circle cx="230" cy="195" r="15" fill="url(#waterSoaked)" />
          </g>
        )}

        {/* 3. BACTERIAL SPOT / SEPTORIA (Shot holes, tiny dark greasy speckles) */}
        {(pattern === 'bacterial_spot' || pattern === 'leaf_mold') && (
          <g>
            {[
              { x: 135, y: 80, r: 4 },
              { x: 155, y: 70, r: 3 },
              { x: 175, y: 95, r: 5 },
              { x: 130, y: 115, r: 4.5 },
              { x: 150, y: 130, r: 3 },
              { x: 170, y: 140, r: 5.5 },
              { x: 135, y: 165, r: 4 },
              { x: 185, y: 170, r: 4 },
              { x: 155, y: 185, r: 3.5 },
              { x: 80, y: 190, r: 4 },
              { x: 95, y: 205, r: 3 },
              { x: 235, y: 185, r: 4 },
              { x: 250, y: 200, r: 3 },
            ].map((spot, i) => (
              <g key={i}>
                <circle cx={spot.x} cy={spot.y} r={spot.r + 2} fill="#ca8a04" opacity="0.7" />
                <circle cx={spot.x} cy={spot.y} r={spot.r} fill="#18181b" />
                <circle cx={spot.x} cy={spot.y} r={spot.r - 1.5} fill="#3f3f46" />
              </g>
            ))}
          </g>
        )}

        {/* 4. YELLOW LEAF CURL VIRUS (Curled edges & chlorotic yellow interveinal zones) */}
        {pattern === 'yellow_curl' && (
          <g opacity="0.85">
            {/* Upward curled leaf edges simulation */}
            <path
              d="M 110 130 C 100 110, 115 80, 135 60"
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 210 130 C 220 110, 205 80, 185 60"
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Stunted cupped fold highlight */}
            <path
              d="M 130 90 Q 160 120 190 90"
              stroke="#fde047"
              strokeWidth="2.5"
              strokeDasharray="4 2"
              fill="none"
            />
          </g>
        )}

        {/* 5. HEALTHY LEAF (Clean, dewy droplets, high gloss) */}
        {pattern === 'healthy' && (
          <g>
            {/* Dewdrop 1 */}
            <ellipse cx="140" cy="95" rx="5" ry="3.5" fill="#ffffff" opacity="0.75" />
            <ellipse cx="138" cy="94" rx="2" ry="1.2" fill="#ffffff" opacity="0.9" />

            {/* Dewdrop 2 */}
            <ellipse cx="185" cy="140" rx="4" ry="2.8" fill="#ffffff" opacity="0.65" />
            
            {/* Chlorophyll vitality glow */}
            <circle cx="160" cy="140" r="35" fill="#34d399" opacity="0.15" />
          </g>
        )}
      </svg>
    </div>
  );
};
