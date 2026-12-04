import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": "Mohamed Mostafa | Full-Stack Developer",
  "/about": "About | Mohamed Mostafa",
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES["/"];
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
