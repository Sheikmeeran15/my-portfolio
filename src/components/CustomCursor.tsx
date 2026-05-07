import { useEffect, useState } from "react";

export const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] hidden md:block rounded-full bg-primary mix-blend-difference transition-[width,height] duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          width: hovering ? 40 : 12,
          height: hovering ? 40 : 12,
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="pointer-events-none fixed z-[9999] hidden md:block rounded-full border border-primary/60 transition-transform duration-300 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: 40,
          height: 40,
          transform: `translate(-50%, -50%) scale(${hovering ? 1.5 : 1})`,
        }}
      />
    </>
  );
};
