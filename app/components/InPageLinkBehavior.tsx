"use client";

import { useEffect } from "react";

function navigateToHash(hash: string, replaceUrl = true) {
  if (!hash) return;

  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    id = "";
  }

  if (!id) {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (replaceUrl) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
    return;
  }

  const target = document.getElementById(id);
  if (!target) {
    if (replaceUrl) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
    return;
  }

  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });

  if (replaceUrl) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  }
}

export default function InPageLinkBehavior() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank") return;

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      ) {
        return;
      }
      if (!url.hash && link.getAttribute("href") !== "#") return;

      event.preventDefault();
      navigateToHash(url.hash);
    };

    document.addEventListener("click", onClick);

    if (window.location.hash) {
      navigateToHash(window.location.hash);
    }

    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
