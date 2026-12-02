"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { nav, profile } from "@/data/profile";
import { useCurrentSection } from "@/lib/useCurrentSection";
import AnchorLink from "./AnchorLink";

// 위에 고정된 메뉴. 메인(home)에서는 지금 읽는 섹션으로 검은 알약이 미끄러지고,
// 첫 화면의 파란 배경을 지나면 흰 바탕으로 바뀝니다. 다른 페이지에서는 처음부터 흰 바탕입니다.
export default function Nav({ home = false }: { home?: boolean }) {
  const current = useCurrentSection(nav).active || nav[0].id;
  const active = home ? current : "";

  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(scrollY > 520);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // 켜진 탭의 위치와 너비를 재서 알약을 그 자리로 옮깁니다.
  const tabs = useRef<HTMLDivElement>(null);
  const [glide, setGlide] = useState<CSSProperties>({ opacity: 0 });
  useEffect(() => {
    const place = () => {
      const a = tabs.current?.querySelector<HTMLElement>("a.on");
      setGlide(a ? { width: a.offsetWidth, transform: `translateX(${a.offsetLeft}px)` } : { opacity: 0 });
    };
    place();
    addEventListener("resize", place);
    document.fonts.ready.then(place);
    return () => removeEventListener("resize", place);
  }, [active]);

  const mark = (
    <>
      JUSEONG<i></i>
    </>
  );

  return (
    // 페이지 전환 때 메뉴는 따로 잡아서 움직이지 않게 합니다(globals.css 의 sidebar).
    <nav
      aria-label="주요 메뉴"
      className={`nav ${!home || pastHero ? "scrolled" : ""}`}
      style={{ viewTransitionName: "sidebar" }}
    >
      {home ? (
        <AnchorLink id="top" className="mark">
          {mark}
        </AnchorLink>
      ) : (
        <Link href="/" className="mark">
          {mark}
        </Link>
      )}
      <div className="tabs" ref={tabs}>
        <span className="glide" style={glide} />
        {nav.map(({ id, label }) =>
          home ? (
            <AnchorLink key={id} id={id} className={active === id ? "on" : ""}>
              {label}
            </AnchorLink>
          ) : (
            <Link key={id} href={`/#${id}`}>
              {label}
            </Link>
          ),
        )}
      </div>
      <a className="cta" href={`mailto:${profile.email}`}>
        메일 보내기 <b>→</b>
      </a>
    </nav>
  );
}
