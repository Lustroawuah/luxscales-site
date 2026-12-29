import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const target = useRef({
    x: 0,
    y: 0,
  });
  const position = useRef({
    x: 0,
    y: 0,
  });
  const frame = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      return;
    }
    target.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    position.current = {
      ...target.current,
    };
    const handleMove = (event: MouseEvent) => {
      target.current = {
        x: event.clientX,
        y: event.clientY,
      };
    };
    const animate = () => {
      position.current.x += (target.current.x - position.current.x) * 0.12;
      position.current.y += (target.current.y - position.current.y) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${position.current.x - 250}px, ${position.current.y - 250}px, 0)`;
      }
      frame.current = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", handleMove);
    frame.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block"
      style={{
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(47,163,154,0.10) 0%, rgba(212,168,83,0.05) 40%, transparent 70%)",
        willChange: "transform",
      }}
      aria-hidden={true}
    />
  );
}
