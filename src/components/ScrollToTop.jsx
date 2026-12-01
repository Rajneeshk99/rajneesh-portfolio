import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

export default function ScrollToTop() {
<<<<<<< HEAD
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          if (lenis) {
            lenis.scrollTo(element, { offset: -88 });
          } else {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

=======
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
<<<<<<< HEAD
  }, [pathname, hash, lenis]);

  return null;
}
=======
  }, [pathname, lenis]);

  return null;
}
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
