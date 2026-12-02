"use client";

import { type ReactNode, useState } from "react";
import { profile } from "@/data/profile";

// 첫 화면의 한 줄 소개 카드. 올리거나 누르면 자기소개(children)가 덮이고, 닫기를 누르면 마우스가 나갈 때까지 닫혀 있습니다.
export default function Who({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  const [closed, setClosed] = useState(false);
  const { before, em, after } = profile.headline;

  return (
    <div
      className={`card who ${on ? "on" : ""} ${closed ? "closed" : ""}`}
      onMouseLeave={() => setClosed(false)}
      onClick={(e) => {
        if (!closed && !(e.target as HTMLElement).closest(".who-intro")) setOn(true);
      }}
    >
      <div className="who-main">
        <div className="k">
          <i className="dot" />
          {profile.role} · {profile.level}
        </div>
        <h1>
          {before}
          <br />
          <em>{em}</em>
          <br />
          {after}
        </h1>
        <div className="who-tags">
          {profile.tags.map((t) => (
            <span key={t}>#{t}</span>
          ))}
        </div>
        <div className="row">
          <button
            type="button"
            className="chip hint"
            onClick={(e) => {
              e.stopPropagation();
              setClosed(false);
              setOn(true);
            }}
          >
            자기소개 보기 →
          </button>
        </div>
      </div>
      <div className="who-intro">
        <div className="intro-head">
          <div className="k">
            <i className="dot" />
            자기소개
          </div>
          <button
            type="button"
            className="intro-x"
            aria-label="자기소개 닫기"
            onClick={(e) => {
              e.stopPropagation();
              setOn(false);
              setClosed(true);
              e.currentTarget.blur();
            }}
          >
            닫기 ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
