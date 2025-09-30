import React from 'react';

interface SubheadingProps {
  children: React.ReactNode;
  className?: string;
}

export default function Subheading({ children, className = '' }: SubheadingProps) {
  return (
    <div className={`flex items-center gap-2 blurry border border-[#474747] px-5 py-1 text-white rounded-[2rem] w-fit ${className}`}>
      {children}
    </div>
  );
}