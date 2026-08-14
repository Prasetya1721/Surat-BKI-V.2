import React from 'react';

export const IDSurveyLogo = ({ height = 38, className = '', style = {}, showText = true }) => {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: 0,
        height,
        ...style,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={showText ? "0 0 500 130" : "0 0 130 130"}
        height={height}
        style={{ height: '100%', width: 'auto', display: 'block' }}
        aria-label="ID Survey Logo"
      >
        <defs>
          <linearGradient id="id-teal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C8B3" />
            <stop offset="100%" stopColor="#00A08B" />
          </linearGradient>
          <linearGradient id="id-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#003B75" />
            <stop offset="100%" stopColor="#002147" />
          </linearGradient>
        </defs>

        {/* Icon: Tilted Oval Badge with White Channel and Teal Checkmark */}
        <g id="logo-icon">
          {/* Dark Blue Base Oval */}
          <path
            d="M 65 14 C 98 14 122 38 122 70 C 122 100 98 122 65 122 C 32 122 8 100 8 70 C 8 38 32 14 65 14 Z"
            fill="url(#id-blue-grad)"
          />
          {/* White cutout contour channel */}
          <path
            d="M 22 52 L 48 78 L 108 18"
            stroke="#ffffff"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Teal/Cyan Checkmark */}
          <path
            d="M 22 52 L 48 78 L 108 18"
            stroke="url(#id-teal-grad)"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Text Part */}
        {showText && (
          <g id="logo-text">
            {/* "ID" text in Teal */}
            <text
              x="138"
              y="76"
              fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
              fontWeight="800"
              fontSize="64"
              fill="#00B5A2"
              letterSpacing="-1.5"
            >
              ID
            </text>
            {/* "Survey" text in Dark Blue */}
            <text
              x="210"
              y="76"
              fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
              fontWeight="800"
              fontSize="64"
              fill="#003875"
              letterSpacing="-1"
            >
              Survey
            </text>
            {/* Tagline "Testing · Inspection · Certification" */}
            <text
              x="140"
              y="106"
              fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
              fontWeight="600"
              fontSize="18"
              fill="#00B5A2"
              letterSpacing="0.8"
            >
              Testing · Inspection · Certification
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default IDSurveyLogo;


