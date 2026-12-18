"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

// 글을 어느 정도 내려 읽으면 오른쪽 아래에 나타나는 "맨 위로" 버튼.
// 움직임 줄이기 설정을 켠 사용자에게는 부드러운 스크롤 없이 바로 이동한다.
const BackToTopButton = ({ label }: { label: string }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full bg-secondary text-foreground shadow-overlay transition-[opacity,translate,background-color] duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-8 sm:bottom-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  );
};

export default BackToTopButton;
