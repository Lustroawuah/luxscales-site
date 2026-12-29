import { type MouseEvent, useRef, useState } from "react";

export function useTilt(strength = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    transition: "transform 0.4s cubic-bezier(0.4,0,0.2,1)",
  });
  return {
    ref,
    style,
    handleMove: (event: MouseEvent<HTMLDivElement>) => {
      const element = ref.current;
      if (!element) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
      setStyle({
        transform: `perspective(1000px) rotateY(${offsetX * strength}deg) rotateX(${-offsetY * strength}deg) scale(1.02)`,
        transition: "transform 0.1s ease-out",
      });
    },
    handleLeave: () => {
      setStyle({
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
        transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
      });
    },
  };
}
