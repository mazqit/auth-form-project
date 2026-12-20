import { useEffect, useState } from "react";

interface Flake {
  id: number;
  left: string;
  duration: string;
  delay: string;
  opacity: string;
  scale: string;
}

export const Snow = () => {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    const count = 40;
    const next: Flake[] = [];
    for (let i = 0; i < count; i += 1) {
      next.push({
        id: i,
        left: `${String(Math.random() * 100)}vw`,
        duration: `${String(6 + Math.random() * 8)}s`,
        delay: `${String(Math.random() * 6)}s`,
        opacity: String(0.3 + Math.random() * 0.6),
        scale: String(0.5 + Math.random()),
      });
    }
    setFlakes(next);
  }, []);

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snow__flake"
          style={{
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
            transform: `scale(${flake.scale})`,
          }}
        />
      ))}
    </div>
  );
};
