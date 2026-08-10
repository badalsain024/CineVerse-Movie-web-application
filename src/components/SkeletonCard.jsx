import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="w-[168px] shrink-0 sm:w-[190px]">
      <div className="skeleton aspect-[2/3] rounded-2xl" />
      <div className="skeleton mt-2 h-3 w-4/5 rounded" />
    </div>
  );
}

export function SkeletonRow({ count = 6 }) {
  return (
    <div className="flex gap-4 overflow-hidden px-4 sm:px-8">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
