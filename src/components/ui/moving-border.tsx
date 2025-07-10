"use client";
import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";

export const MovingBorder = ({
  duration = 4000,
  rx = "16", // small rounding
  ry = "16",
  children,
  className = "",
}: {
  duration?: number;
  rx?: string;
  ry?: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const pathRef = useRef<SVGRectElement | null>(null);
  const [length, setLength] = useState(0);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (pathRef.current) {
      const totalLength = pathRef.current.getTotalLength();
      setLength(totalLength);
    }
  }, []);

  useAnimationFrame((time) => {
    if (!length) return;
    const pxPerMillisecond = length / duration;
    const progressValue = (time * pxPerMillisecond) % length;
    progress.set(progressValue);
  });

  const x = useTransform(progress, (val) =>
    pathRef.current?.getPointAtLength(val)?.x ?? 0
  );
  const y = useTransform(progress, (val) =>
    pathRef.current?.getPointAtLength(val)?.y ?? 0
  );

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <div className={`relative inline-block ${className}`}>
      {/* SVG path for animation tracking */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        preserveAspectRatio="none"
      >
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          rx={rx}
          ry={ry}
          fill="none"
          ref={pathRef}
        />
      </svg>

      {/* Glowing dot */}
      <motion.div
        className="z-10 pointer-events-none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: "radial-gradient(var(--cyan-500) 40%, transparent 60%)",
          opacity: 0.8,
          transform,
        }}
      />

      {/* Wrapped children */}
      <div className="relative z-20">{children}</div>
    </div>
  );
};
