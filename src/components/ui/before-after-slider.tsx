"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
  className?: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeLabel = "Przed",
  afterLabel = "Po",
  beforeContent,
  afterContent,
  className,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPositionFromEvent = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const pct = Math.min(100, Math.max(0, (x / rect.width) * 100));
      setPosition(pct);
    },
    []
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    []
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      getPositionFromEvent(e.clientX);
    },
    [isDragging, getPositionFromEvent]
  );

  const onPointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onContainerClick = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) {
        getPositionFromEvent(e.clientX);
      }
    },
    [isDragging, getPositionFromEvent]
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative select-none overflow-hidden rounded-2xl cursor-col-resize",
        isDragging && "cursor-grabbing",
        className
      )}
      onClick={onContainerClick}
    >
      {/* Before layer (full width, clipped on right) */}
      <div className="absolute inset-0 w-full h-full">
        {beforeContent}
      </div>

      {/* After layer (clipped from left by position) */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${position}%` }}
      >
        {afterContent}
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] z-20"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      />

      {/* Drag handle */}
      <div
        className={cn(
          "absolute top-1/2 z-30 flex items-center justify-center",
          "w-10 h-10 -mt-5 -ml-5 rounded-full",
          "bg-white shadow-lg border border-white/20",
          "transition-transform duration-100",
          isDragging ? "scale-110" : "hover:scale-105"
        )}
        style={{ left: `${position}%` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <GripVertical className="h-5 w-5 text-gray-500" />
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
        <span className="bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
        <span className="bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>
    </div>
  );
}
