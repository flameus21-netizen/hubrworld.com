import React from 'react';

export const Logo = ({ className = "w-9 h-9" }: { className?: string }) => {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* 중앙 융합 코어: 순백색에서 핫핑크, 그리고 딥블루로 퍼지는 그라데이션 */}
        <radialGradient id="coreFusion" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="10%" stopColor="#fdf2f8" />
          <stop offset="25%" stopColor="#f472b6" /> {/* 열정의 핑크 */}
          <stop offset="50%" stopColor="#db2777" />
          <stop offset="75%" stopColor="#4f46e5" /> {/* 블루오션으로의 전환 */}
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
        </radialGradient>
        
        {/* 고요한 블루오션 파문 (위에서 본 앵글) */}
        <radialGradient id="oceanSurface" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
          <stop offset="40%" stopColor="#1e40af" stopOpacity="0" />
          <stop offset="70%" stopColor="#2563eb" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
        </radialGradient>

        {/* 에너지가 모여드는 궤적 그라데이션 */}
        <linearGradient id="energyTrail" x1="50" y1="0" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* 1. 고요한 바다의 파문 (Concentric Ripples) */}
      <circle cx="50" cy="50" r="48" fill="url(#oceanSurface)" />
      <circle cx="50" cy="50" r="44" stroke="#1e40af" strokeWidth="0.5" strokeDasharray="1 3" opacity="0.6" />
      <circle cx="50" cy="50" r="34" stroke="#3b82f6" strokeWidth="1" opacity="0.3" />
      <circle cx="50" cy="50" r="24" stroke="#6366f1" strokeWidth="1.5" opacity="0.5" />

      {/* 2. 중심으로 모여드는 핑크 에너지 궤적 (교차 및 융합) */}
      <g>
        <animateTransform 
          attributeName="transform" 
          type="rotate" 
          from="0 50 50" 
          to="360 50 50" 
          dur="24s" 
          repeatCount="indefinite" 
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <path
            key={angle}
            d="M 50 2 C 70 15 62 35 50 46"
            stroke="url(#energyTrail)"
            strokeWidth={i % 2 === 0 ? "2.5" : "1.5"}
            strokeLinecap="round"
            transform={`rotate(${angle} 50 50)`}
            opacity={i % 2 === 0 ? "0.9" : "0.6"}
          />
        ))}
      </g>

      {/* 3. 반대 방향으로 회전하는 미세 에너지 입자 (교차 효과 극대화) */}
      <g>
        <animateTransform 
          attributeName="transform" 
          type="rotate" 
          from="360 50 50" 
          to="0 50 50" 
          dur="16s" 
          repeatCount="indefinite" 
        />
        {[22.5, 112.5, 202.5, 292.5].map((angle) => (
          <circle 
            key={angle} 
            cx="50" 
            cy="12" 
            r="1.5" 
            fill="#f9a8d4" 
            transform={`rotate(${angle} 50 50)`} 
            opacity="0.8" 
          />
        ))}
        {[67.5, 157.5, 247.5, 337.5].map((angle) => (
          <circle 
            key={angle} 
            cx="50" 
            cy="28" 
            r="1" 
            fill="#60a5fa" 
            transform={`rotate(${angle} 50 50)`} 
            opacity="0.6" 
          />
        ))}
      </g>

      {/* 4. 중앙의 강렬하게 빛나는 융합 코어 */}
      <circle cx="50" cy="50" r="16" fill="url(#coreFusion)">
        <animate attributeName="r" values="15;17;15" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.85;1;0.85" dur="4s" repeatCount="indefinite" />
      </circle>
      
      {/* 가장 뜨거운 중심점 */}
      <circle cx="50" cy="50" r="4" fill="#ffffff">
        <animate attributeName="r" values="3.5;5;3.5" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
};
