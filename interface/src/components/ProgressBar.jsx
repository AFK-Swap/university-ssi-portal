import React from "react";

export default function ProgressBar({ total, current }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-16">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === current
              ? "w-10 bg-gradient-to-r from-indigo-500 to-purple-600"
              : i < current
              ? "w-6 bg-indigo-400/60"
              : "w-6 bg-slate-700"
          }`}
        />
      ))}
    </div>
  );
}