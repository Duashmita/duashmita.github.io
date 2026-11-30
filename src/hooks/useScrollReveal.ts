import { useEffect } from "react";

// Fades in every `.scroll-reveal` element as it enters the viewport.
// A MutationObserver picks up elements added later (e.g. after navigating
// back to the home page), which would otherwise stay invisible.
const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const watch = (root: ParentNode) => {
      root.querySelectorAll(".scroll-reveal:not(.in-view)").forEach((el) => observer.observe(el));
    };
    watch(document);

    const mutations = new MutationObserver((records) => {
      records.forEach((r) =>
        r.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".scroll-reveal:not(.in-view)")) observer.observe(node);
          watch(node);
        })
      );
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
};

export default useScrollReveal;
