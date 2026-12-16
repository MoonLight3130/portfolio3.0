import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  caption: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  caption,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#F5F2ED]/10 ${className}`}
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold block mb-2">
          {label}
        </span>
        <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight uppercase text-[#F5F2ED] leading-none">
          {title}
        </h2>
      </div>
      <p className="font-mono text-xs text-[#F5F2ED]/50 sm:text-right mt-4 sm:mt-0 uppercase tracking-wider sm:whitespace-nowrap">
        {caption}
      </p>
    </div>
  );
};
