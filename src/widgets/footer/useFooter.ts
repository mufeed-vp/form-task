import { useCallback } from "react";

export function useFooter() {
  // Handler to scroll to the top of the page
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return {
    scrollToTop,
  };
}
