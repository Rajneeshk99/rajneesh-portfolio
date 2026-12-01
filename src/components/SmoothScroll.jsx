<<<<<<< HEAD
import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  if (prefersReducedMotion) {
    return children;
  }

=======
import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
  return (
    <ReactLenis
      root
      options={{
<<<<<<< HEAD
        duration: 1.05,
=======
        duration: 1.2,
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
