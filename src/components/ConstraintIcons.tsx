import React from 'react';
import { ConstraintItem } from '../constants';

export const ConstraintIcon: React.FC<{
  type: ConstraintItem['icon'];
  color?: string;
  size?: number;
}> = ({ type, color = '#ffffff', size = 28 }) => {
  switch (type) {
    case 'globe':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.9" />
          <ellipse cx="12" cy="12" rx="4.5" ry="9.5" stroke={color} strokeWidth="1.6" />
          <line x1="2.5" y1="12" x2="21.5" y2="12" stroke={color} strokeWidth="1.6" />
          <path d="M4.2 7.5 H19.8 M4.2 16.5 H19.8" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    case 'hourglass':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <line x1="6" y1="3.5" x2="18" y2="3.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="20.5" x2="18" y2="20.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path
            d="M7.5 3.5 C7.5 9 12 10.5 12 12 C12 13.5 7.5 15 7.5 20.5 M16.5 3.5 C16.5 9 12 10.5 12 12 C12 13.5 16.5 15 16.5 20.5"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M9.5 18.5 L12 15.5 L14.5 18.5 Z" fill={color} opacity="0.8" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke={color} strokeWidth="1.9" />
          <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke={color} strokeWidth="1.7" />
          <line x1="8" y1="3" x2="8" y2="6.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="3" x2="16" y2="6.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <rect x="7" y="12.5" width="2.5" height="2.5" fill={color} />
          <rect x="11" y="12.5" width="2.5" height="2.5" fill={color} />
          <rect x="15" y="12.5" width="2.5" height="2.5" fill={color} />
          <rect x="7" y="16" width="2.5" height="2.2" fill={color} />
          <rect x="11" y="16" width="2.5" height="2.2" fill={color} />
        </svg>
      );
    case 'brush':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M18.5 3.5 L20.5 5.5 L11.5 14.5 L9.5 12.5 Z"
            fill={color}
            stroke={color}
            strokeWidth="1.2"
          />
          <path
            d="M9.5 12.5 C7.2 13 6 15 5.5 17 C5 18.5 3.8 19.5 3 19.8 C5.5 20.5 8.8 19.8 10.5 18 C11.5 16.9 11.8 15.5 11.5 14.5 Z"
            fill={color}
          />
        </svg>
      );
    case 'music':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M9 17.5 V6.5 L19 4.5 V15.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6.8" cy="17.5" r="2.5" fill={color} />
          <circle cx="16.8" cy="15.5" r="2.5" fill={color} />
        </svg>
      );
  }
};

export const GenericPhotoCard: React.FC<{
  width?: number;
  height?: number;
  showRejectStamp?: boolean;
  stampScale?: number;
  style?: React.CSSProperties;
}> = ({
  width = 210,
  height = 145,
  showRejectStamp = false,
  stampScale = 1,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#e4ddd0',
        border: '2px solid #bfb5a3',
        borderRadius: 2,
        padding: 10,
        boxSizing: 'border-box',
        boxShadow: '0 8px 18px rgba(0, 0, 0, 0.42)',
        position: 'relative',
        ...style,
      }}
    >
      {/* Generic bland grey beach/silhouette image */}
      <div
        style={{
          width: '100%',
          height: '78%',
          background: 'linear-gradient(180deg, #cbc5ba 0%, #b8b1a5 58%, #9e978b 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Distant flat horizon */}
        <div
          style={{
            position: 'absolute',
            bottom: '34%',
            left: 0,
            right: 0,
            height: 2,
            backgroundColor: '#8d867a',
          }}
        />
        {/* Generic silhouette */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 180 95"
          style={{ position: 'absolute', inset: 0 }}
        >
          <path d="M0 64 Q45 56 95 62 T180 60 L180 95 L0 95 Z" fill="#a8a196" />
          <circle cx="58" cy="48" r="6" fill="#827c72" />
          <path d="M51 55 Q58 53 65 55 L68 78 L48 78 Z" fill="#827c72" />
        </svg>
      </div>
      {/* Bland caption lines */}
      <div
        style={{
          marginTop: 7,
          display: 'flex',
          gap: 6,
          alignItems: 'center',
        }}
      >
        <div style={{ width: '48%', height: 4, backgroundColor: '#c2bab0', borderRadius: 2 }} />
        <div style={{ width: '24%', height: 4, backgroundColor: '#cfc8be', borderRadius: 2 }} />
      </div>

      {/* Red circle X stamp */}
      {showRejectStamp && (
        <div
          style={{
            position: 'absolute',
            right: 16,
            bottom: 14,
            transform: `scale(${stampScale}) rotate(-8deg)`,
            transformOrigin: 'center center',
          }}
        >
          <svg width={width * 0.34} height={width * 0.34} viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="rgba(201, 52, 43, 0.08)"
              stroke="#c9342b"
              strokeWidth="5.5"
            />
            <line
              x1="20"
              y1="20"
              x2="44"
              y2="44"
              stroke="#c9342b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="44"
              y1="20"
              x2="20"
              y2="44"
              stroke="#c9342b"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
