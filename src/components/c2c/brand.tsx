import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Campus to Corporate home">
      <span className="brand-mark">
        <GraduationCap size={25} strokeWidth={1.8} />
      </span>
      <span>
        <span className="brand-name block">Campus to Corporate</span>
        <span className="brand-caption block">AMBITION MEETS OPPORTUNITY</span>
      </span>
    </Link>
  );
}
