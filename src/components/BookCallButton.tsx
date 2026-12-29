import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface BookCallButtonProps {
  children: ReactNode;
  className?: string;
}

/** Sends visitors straight to the booking calendar at /book. */
export default function BookCallButton({
  children,
  className = "btn-primary glow-pulse",
}: BookCallButtonProps) {
  return (
    <Link to="/book" className={className}>
      {children}
    </Link>
  );
}
