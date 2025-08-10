// src/components/ScrollToTop.tsx

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop bileşeni, route değiştiğinde (sayfa değiştiğinde)
 * pencereyi en üst konuma kaydırır.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
