"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ScreenOnContext } from "./ScreenContext";
import Image from "next/image";
import logo from "../app/icon.png";

export default function CrtShell({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const monitorRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Power on once fonts and the page have finished loading.
  useEffect(() => {
    let boot: ReturnType<typeof setTimeout> | undefined;
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    Promise.all([document.fonts.ready, loaded]).then(() => {
      boot = setTimeout(() => setOn(true), 900);
    });
    const fallback = setTimeout(() => setOn(true), 3500);
    return () => {
      clearTimeout(boot);
      clearTimeout(fallback);
    };
  }, []);

  // Focus the screen when it turns on so arrow keys, Space and PageDown scroll it.
  useEffect(() => {
    if (on) screenRef.current?.focus({ preventScroll: true });
  }, [on]);

  // The screen is the scroll container on large displays, so reset it per page.
  useEffect(() => {
    screenRef.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Scrolling with the mouse wheel anywhere on the monitor (bezel included).
  // A native listener is used on purpose: it ignores the image overlay, which
  // is portaled outside the monitor.
  useEffect(() => {
    const monitor = monitorRef.current;
    if (!monitor) return;
    const onWheel = (e: WheelEvent) => {
      const screen = screenRef.current;
      if (!screen || e.ctrlKey) return; // ctrl + wheel is browser zoom
      if (e.target instanceof Node && screen.contains(e.target)) return; // the screen scrolls itself
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? screen.clientHeight : 1;
      screen.scrollBy({ top: e.deltaY * unit });
    };
    monitor.addEventListener("wheel", onWheel, { passive: true });
    return () => monitor.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <ScreenOnContext.Provider value={on}>
      <div ref={monitorRef} className="crt-monitor" data-on={on}>
        <div className="crt-frame">
          <main ref={screenRef} className="crt-screen" tabIndex={-1}>
            {children}
          </main>
          <div className="crt-glass" aria-hidden="true" />
        </div>
        <div className="crt-chin" aria-hidden="true">
          <div className="flex gap-2 items-center">
            <Image
              className=""
              src={logo}
              alt="eloishema.dev"
              width={32}
              height={32}
            />
            <span className="crt-brand">eloishema.dev</span>
          </div>
          <div className="crt-controls">
            <span className="crt-btn" />
            <span className="crt-btn" />
            <span className="crt-btn" />
            <span className="crt-btn" />
            <span className="crt-led" />
            <span className="crt-btn crt-power">
              <span className="crt-power-mark" />
            </span>
          </div>
        </div>
      </div>
    </ScreenOnContext.Provider>
  );
}
