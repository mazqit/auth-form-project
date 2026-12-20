import { useEffect, useState } from "react";

interface Piece {
  id: number;
  left: string;
  color: string;
  duration: string;
  delay: string;
}

interface ConfettiProps {
  trigger: number;
}

const COLORS = ["#c162f3", "#a94be0", "#4cd97b", "#ffd166", "#ff6b81"];

export const Confetti = ({ trigger }: ConfettiProps) => {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (trigger === 0) {
      setPieces([]);
      return;
    }
    const next: Piece[] = [];
    for (let i = 0; i < 60; i += 1) {
      next.push({
        id: i,
        left: `${String(Math.random() * 100)}vw`,
        color: COLORS[i % COLORS.length] ?? "#c162f3",
        duration: `${String(2 + Math.random() * 2)}s`,
        delay: `${String(Math.random() * 0.6)}s`,
      });
    }
    setPieces(next);
    const timer = window.setTimeout(() => {
      setPieces([]);
    }, 5000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [trigger]);

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti__piece"
          style={{
            left: piece.left,
            background: piece.color,
            animationDuration: piece.duration,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </div>
  );
};
