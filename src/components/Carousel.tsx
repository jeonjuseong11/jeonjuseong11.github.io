"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Big from "./Big";

type Slide = {
  id: string;
  href: string;
  title: string;
  desc: string;
  labels: string[];
  big: string[];
  bigLabel: string;
};

// 첫 화면의 프로젝트 카드. 3.5초마다 다음 프로젝트가 가운데로 오고, 옆 카드를 누르거나 밀어서 넘길 수 있습니다.
// 가운데 카드를 누르면 그 프로젝트의 상세 페이지로 갑니다.
export default function Carousel({ slides }: { slides: Slide[] }) {
  const router = useRouter();
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (to: number) => setI((to + n) % n);

  // i 가 바뀔 때마다 타이머를 새로 걸어서, 직접 넘긴 직후에 바로 또 넘어가지 않게 합니다.
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 3500);
    return () => clearTimeout(t);
  }, [paused, n, i]);

  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  return (
    <div className="card pcar" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pc-head">
        <span>운영 중인 프로젝트</span>
        <a href="#projects" className="gbtn on-color" aria-label="프로젝트 전체 보기">
          →
        </a>
      </div>
      <div
        className="pc-track"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          dragged.current = false;
        }}
        onPointerMove={(e) => {
          if (startX.current !== null && Math.abs(e.clientX - startX.current) > 10) dragged.current = true;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        {slides.map((s, k) => {
          // 가운데(c), 왼쪽(l), 오른쪽(r), 나머지는 숨김(h)
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const pos = d === 0 ? "c" : d === -1 ? "l" : d === 1 ? "r" : "h";
          return (
            <div
              key={s.id}
              className="pc-slide"
              data-pos={pos}
              inert={pos === "h"}
              onClick={() => {
                if (dragged.current) return;
                // 가운데 카드는 상세로 가고, 옆 카드는 가운데로 옵니다.
                if (k === i) router.push(s.href);
                else go(k);
              }}
            >
              <div className="pc-meta">
                {s.labels.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
              <div className="pc-name">{s.title}</div>
              <div className="pc-desc">{s.desc}</div>
              <div className="pc-res">
                <Big parts={s.big} />
                <span>{s.bigLabel}</span>
                <Link
                  href={s.href}
                  className="gbtn on-color pc-open"
                  aria-label={`${s.title} 자세히 보기`}
                  tabIndex={pos === "c" ? 0 : -1}
                  onClick={(e) => e.stopPropagation()}
                >
                  →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <div className="pc-dots">
        {slides.map((s, k) => (
          <button
            key={s.id}
            type="button"
            className={k === i ? "on" : ""}
            aria-label={`${k + 1}번째 프로젝트`}
            onClick={() => go(k)}
          />
        ))}
      </div>
    </div>
  );
}
