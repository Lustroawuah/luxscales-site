import { type ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

const REVEAL_CLASS = {
  up: "reveal",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
};

interface RevealProps {
  children: ReactNode;
  direction?: keyof typeof REVEAL_CLASS;
  className?: string;
  delay?: string | number;
}

export default function Reveal({ children, direction = "up", className = "", delay = "" }: RevealProps) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`${REVEAL_CLASS[direction]} ${visible ? "reveal-visible" : ""} ${delay} ${className}`}
    >
      {children}
    </div>
  );
}
