"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { how } from "@/data/profile";

// 첫 화면의 "이렇게 일해요". 항목을 누르면 그 아래에 설명과 근거 수치가 뜹니다.
export default function How() {
  const [hover, setHover] = useState(0);
  const [pop, setPop] = useState<{ i: number; style: CSSProperties } | null>(null);

  // 바깥을 누르거나, Esc 를 누르거나, 창 크기가 바뀌면 닫습니다.
  useEffect(() => {
    if (!pop) return;
    const close = () => setPop(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    addEventListener("resize", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
      removeEventListener("resize", close);
    };
  }, [pop]);

  const item = pop && how[pop.i];

  return (
    <div className="card how">
      <div className="wl-top">
        <span className="k">이렇게 일해요</span>
        <span className="how-hint">눌러서 자세히</span>
      </div>
      <div className="opts">
        {how.map((h, i) => (
          <button
            key={h.title}
            type="button"
            className={`opt ${hover === i || pop?.i === i ? "on" : ""}`}
            aria-expanded={pop?.i === i}
            onMouseEnter={() => setHover(i)}
            onClick={(e) => {
              e.stopPropagation();
              if (pop?.i === i) return setPop(null);
              const r = e.currentTarget.getBoundingClientRect();
              const width = Math.min(340, innerWidth - 32);
              setPop({
                i,
                style: {
                  width,
                  left: Math.max(16, Math.min(r.left, innerWidth - width - 16)),
                  top: r.bottom + scrollY + 8,
                },
              });
            }}
          >
            {h.title}
            <b>✓</b>
          </button>
        ))}
      </div>
      {item &&
        createPortal(
          <div
            className="pop"
            role="dialog"
            aria-label={item.title}
            style={pop.style}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="pop-x" aria-label="닫기" onClick={() => setPop(null)}>
              ✕
            </button>
            <div className="pop-k">{item.k}</div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
            <div className="pop-ev">
              {item.evidence.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
