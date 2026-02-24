"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [stage, setStage] = useState<"enter" | "exit">("enter");
  const prevPath = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPath.current) {
      // Route changed — start exit animation
      setStage("exit");
      const timeout = setTimeout(() => {
        window.scrollTo(0, 0);
        setDisplayChildren(children);
        setStage("enter");
        prevPath.current = pathname;
      }, 250);
      return () => clearTimeout(timeout);
    } else {
      // Same route, just update children (e.g. re-render)
      setDisplayChildren(children);
    }
  }, [pathname, children]);

  return (
    <div
      className={`page-transition ${stage === "enter" ? "page-enter" : "page-exit"}`}
    >
      {displayChildren}
    </div>
  );
}
