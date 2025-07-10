import * as React from 'react';

export function SampoornaKrishiLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 20h10" />
      <path d="M12 20V4" />
      <path d="M4 12a8 8 0 0 1 8-8 8 8 0 0 1 8 8c0 4.42-3.58 8-8 8h-4" />
      <path d="M8 12a4 4 0 0 1 4-4 4 4 0 0 1 4 4" />
    </svg>
  );
}
