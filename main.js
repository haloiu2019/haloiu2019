"use strict";

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const practiceFrame = document.querySelector(".typing-frame");
if (practiceFrame) {
  const minimumPracticeHeight = () => {
    if (window.matchMedia("(max-width: 680px)").matches) return 1330;
    if (window.matchMedia("(max-width: 900px)").matches) return 1120;
    return 980;
  };

  const fitPracticeFrame = () => {
    const frameDocument = practiceFrame.contentDocument;
    if (!frameDocument || !frameDocument.body || !frameDocument.documentElement) return;

    const contentHeight = Math.max(
      frameDocument.body.scrollHeight,
      frameDocument.documentElement.scrollHeight
    );
    if (contentHeight > practiceFrame.clientHeight) {
      practiceFrame.style.height = `${contentHeight}px`;
    }
  };

  const resetPracticeFrameHeight = () => {
    practiceFrame.style.height = `${minimumPracticeHeight()}px`;
    window.requestAnimationFrame(fitPracticeFrame);
  };

  practiceFrame.addEventListener("load", () => {
    fitPracticeFrame();

    const frameDocument = practiceFrame.contentDocument;
    if (frameDocument && frameDocument.body && "ResizeObserver" in window) {
      const observer = new ResizeObserver(fitPracticeFrame);
      observer.observe(frameDocument.body);
    }
  });

  window.addEventListener("resize", resetPracticeFrameHeight);
}
