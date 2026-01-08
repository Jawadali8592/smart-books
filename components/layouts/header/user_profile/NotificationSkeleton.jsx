import React from 'react';

export default function NotificationSkeleton() {
  return (
    <div className="flex items-start gap-2 p-4">
      {/* Unread dot */}
      <div className="skeleton skeleton-circle w-2 h-2 mt-2" />

      {/* Avatar placeholder */}
      <div className="skeleton skeleton-circle w-9 h-9" />

      {/* Main text placeholders */}
      <div className="flex flex-col gap-2 flex-1">
        <div className="skeleton skeleton-line w-[70%] h-4" />
        <div className="skeleton skeleton-line w-[50%] h-3" />
      </div>

      {/* Timestamp placeholder */}
      <div className="skeleton skeleton-line w-10 h-3 mt-1" />
    </div>
  );
}
