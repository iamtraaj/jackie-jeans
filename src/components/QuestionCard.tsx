"use client";

import { ReactNode } from "react";

interface QuestionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  badge?: string;
}

export function QuestionCard({
  title,
  subtitle,
  children,
  badge,
}: QuestionCardProps) {
  return (
    <div className="w-full">
      {badge && (
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 tracking-wide uppercase">
          {badge}
        </span>
      )}
      <h2 className="text-2xl font-bold text-stone-900 leading-tight mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-stone-500 text-sm leading-relaxed mb-6">{subtitle}</p>
      )}
      <div>{children}</div>
    </div>
  );
}
