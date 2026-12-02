import { type ReactNode, ViewTransition } from "react";
import type { TocItem } from "@/lib/useCurrentSection";
import Nav from "./Nav";
import Toc from "./Toc";

// 모든 페이지가 쓰는 틀: 위에 고정 메뉴, 아래에 본문. 메인은 카드 격자이고, 그 밖의 페이지는 목차와 흰 카드 본문입니다.
export default function PageShell({
  pageKey,
  home = false,
  links,
  toc = [],
  children,
}: {
  pageKey: string; // 페이지마다 다른 값. 이 값이 바뀌어야 본문이 새로 들어오는 것으로 처리돼 전환 효과가 납니다.
  home?: boolean;
  links?: ReactNode;
  toc?: TocItem[];
  children: ReactNode;
}) {
  // 페이지 끝 표시. 메뉴와 목차가 여기를 보고 마지막 항목을 켭니다.
  const end = <div id="page-end" />;
  return (
    // 페이지를 옮길 때 이전 본문은 흐려지며 사라지고, 새 본문은 아래에서 살짝 올라옵니다.
    // ViewTransition 은 다른 태그 안쪽에 있으면 들어오고 나가는 효과가 동작하지 않아서 가장 바깥에 둡니다.
    <ViewTransition key={pageKey} enter="page-in" exit="page-out" default="none">
      <div id="top" className={home ? "hero-bg" : ""}>
        <Nav home={home} />
        {home ? (
          <main className="wrap">
            {children}
            {end}
          </main>
        ) : (
          <div className="wrap pb-16 pt-[92px] lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-6">
            <aside className="lg:sticky lg:top-[92px] lg:max-h-[calc(100dvh-110px)] lg:self-start lg:overflow-y-auto">
              <ul className="text-sm">{links}</ul>
              {/* 상세 페이지의 사례 목차는 길어서 좁은 화면에서는 숨깁니다. */}
              <Toc items={toc} hideOnMobile />
            </aside>
            <main className="mt-4 rounded-3xl bg-card p-6 sm:p-10 lg:mt-0">
              {children}
              {end}
            </main>
          </div>
        )}
      </div>
    </ViewTransition>
  );
}
