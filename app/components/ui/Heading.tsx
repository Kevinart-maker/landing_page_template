import React from 'react';

interface HeadingProps {
  children: React.ReactNode;
  className?: string;
}

export default function Heading({ children, className = '' }: HeadingProps) {
  return (
    <h1 className={`text-[1.8rem] text-center xl:text-[3rem] font-semibold leading-tight tracking-tighter ${className}`}>
      {children}
    </h1>
  );
}