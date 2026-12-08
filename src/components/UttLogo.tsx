import React from 'react';

interface UttLogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

/**
 * Logo chuẩn nhận diện Trường ĐH Công nghệ Giao thông Vận tải (UTT):
 * - Nền xanh tím than UTT (#232161) & biểu tượng cam vàng UTT (#F7941D)
 * - Chữ U phía trên cách điệu góc nhọn trung tâm
 * - Hai nhịp cầu uốn cong hình quyển sách mở + hai trụ chữ T vững chãi
 */
export const UttLogo: React.FC<UttLogoProps> = ({
  className = 'w-12 h-12',
  variant = 'default',
}) => {
  const bg = variant === 'light' ? '#232161' : '#232161';
  const strokeRing = variant === 'light' ? 'rgba(247, 148, 29, 0.85)' : '#F7941D';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Trường Đại học Công nghệ Giao thông Vận tải (UTT)"
    >
      {/* Official UTT deep indigo badge */}
      <circle cx="50" cy="50" r="47" fill={bg} stroke={strokeRing} strokeWidth="2.5" />

      {/* Top U symbol with pointed center bottom */}
      <path
        d="M32 22 H40 V35 L50 39 L60 35 V22 H68 V39 L50 46 L32 39 Z"
        fill="#F7941D"
      />

      {/* Left sweeping arch + T pillar */}
      <path
        d="M18 57 C28 50 40 46 49 48 C47 52 44 54 39 56 V73 H31 V59 C26 61 22 64 18 67 Z"
        fill="#F7941D"
      />

      {/* Right sweeping arch + T pillar */}
      <path
        d="M82 57 C72 50 60 46 51 48 C53 52 56 54 61 56 V73 H69 V59 C74 61 78 64 82 67 Z"
        fill="#F7941D"
      />

      {/* UTT subtitle */}
      <text
        x="50"
        y="86"
        textAnchor="middle"
        fill="#F7941D"
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="2.4"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        UTT
      </text>
    </svg>
  );
};
