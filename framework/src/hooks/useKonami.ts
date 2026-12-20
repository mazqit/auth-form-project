import { useEffect, useRef } from "react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;

export const useKonami = (onActivate: () => void): void => {
  const indexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const expected: string | undefined = KONAMI[indexRef.current];
      const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (pressed === expected) {
        indexRef.current += 1;
        if (indexRef.current === KONAMI.length) {
          indexRef.current = 0;
          onActivate();
        }
        return;
      }
      indexRef.current = pressed === KONAMI[0] ? 1 : 0;
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onActivate]);
};
