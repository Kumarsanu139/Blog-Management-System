import React from "react";

// Base skeleton pulse item
export function SkeletonPulse({ className = "", ...props }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-border-base dark:bg-slate-800 ${className}`}
      {...props}
    />
  );
}

// Skeleton for blog post card
export function PostCardSkeleton() {
  return (
    <div className="bg-bg-surface border border-border-base rounded-2xl p-5 md:p-6 shadow-sm">
      <SkeletonPulse className="h-6 w-3/4 mb-3" />
      <SkeletonPulse className="h-4 w-full mb-2" />
      <SkeletonPulse className="h-4 w-5/6 mb-4" />
      <div className="flex justify-between items-center mt-2">
        <SkeletonPulse className="h-3 w-1/4" />
        <SkeletonPulse className="h-3 w-1/6" />
      </div>
    </div>
  );
}

// Skeleton for dashboard statistics
export function StatSkeleton() {
  return (
    <div className="bg-bg-surface border border-border-base rounded-2xl p-5 shadow-sm">
      <SkeletonPulse className="h-8 w-1/3 mb-2" />
      <SkeletonPulse className="h-4 w-1/2" />
    </div>
  );
}

// Skeleton for post detail view
export function PostDetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl py-6 space-y-6">
      <SkeletonPulse className="h-4 w-24 mb-4" />
      <div className="bg-bg-surface border border-border-base rounded-3xl p-6 shadow-sm space-y-4">
        <SkeletonPulse className="h-10 w-2/3" />
        <div className="flex justify-between">
          <SkeletonPulse className="h-4 w-1/4" />
          <SkeletonPulse className="h-4 w-16" />
        </div>
        <div className="space-y-2 pt-4">
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-5/6" />
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-2/3" />
        </div>
      </div>
      <div className="space-y-4 pt-4">
        <SkeletonPulse className="h-6 w-32" />
        <div className="flex gap-3">
          <SkeletonPulse className="h-12 flex-1" />
          <SkeletonPulse className="h-12 w-24" />
        </div>
        <div className="space-y-3 pt-2">
          <SkeletonPulse className="h-20 w-full" />
          <SkeletonPulse className="h-20 w-full" />
        </div>
      </div>
    </div>
  );
}
