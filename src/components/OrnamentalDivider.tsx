import React from 'react';

export default function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center my-8 gap-3" id="ornamental-divider">
      <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-brand-gold" />
      <div className="w-1.5 h-1.5 rotate-45 bg-brand-gold" />
      <div className="w-2.5 h-2.5 rotate-45 border border-brand-gold flex items-center justify-center">
        <div className="w-1 h-1 rotate-45 bg-brand-gold" />
      </div>
      <div className="w-1.5 h-1.5 rotate-45 bg-brand-gold" />
      <div className="h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-brand-gold" />
    </div>
  );
}
