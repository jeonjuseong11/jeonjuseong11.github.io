import Link from "next/link";
import { type ReactNode, ViewTransition } from "react";
import Avatar from "@/components/Avatar";
import Big from "@/components/Big";
import PageShell from "@/components/PageShell";
import Tech from "@/components/Tech";
import Who from "@/components/Who";
import { careers, changes, education, how, profile, skills } from "@/data/profile";
import { projectHref, projects } from "@/data/projects";
import { splitByPhrases } from "@/lib/splitByPhrases";

// 소개 첫 문단. story.links 에 적힌 구절만 해당 프로젝트 상세로 가는 링크가 됩니다.
function Story() {
  const { text, links } = profile.story;
  const parts = splitByPhrases(
    text,
    links.map((l) => l.phrase),
  );
  return (
    <p>
      {parts.map((part, i) => {
        const link = links.find((l) => l.phrase === part);
        return link ? (
          <Link key={i} href={projectHref(link.project)} className="link">
            {part}
          </Link>
        ) : (
          part
        );
      })}
    </p>
  );
}

function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="sec" id={id}>
      <h2 className="sec-title">
        {title}
        {hint && <span className="sec-hint">{hint}</span>}
      </h2>
      {children}
    </section>
  );
}

const external = { target: "_blank", rel: "noreferrer" };
const githubText = profile.github.replace("https://", "");
// 카드 위 태그의 색
const kw: Record<string, string> = { 웹: "kw-web", 앱: "kw-app", 사내: "kw-tool" };

export default function Home() {
  const info = [
    { label: "직무", value: `${profile.role} · ${profile.level}` },
    { label: "소속", value: `${careers[0].company} ${careers[0].team}` },
    { label: "경력", value: careers[0].period },
    ...(education[0] ? [{ label: "학력", value: education[0].title }] : []),
    { label: "이메일", value: profile.email },
  ];

  const intro = (
    <>
      <Story />
      {profile.about.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </>
  );

  return (
    <PageShell pageKey="home" home>
      <section className="hero" id="about" aria-label="소개">
        <div className="bento">
          {/* 사진. 올리거나 누르면 기본 정보가 덮입니다. */}
          <div className="card photo" tabIndex={0}>
            <Avatar />
            <div className="ph-name">{profile.name}</div>
            <div className="ph-info">
              <div className="ph-info-name">
                {profile.name} <span>{profile.nameEn}</span>
              </div>
              <dl>
                {info.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <Who>{intro}</Who>

          <div className="card skillcard">
            <div className="wl-top">
              <span className="k">주력 기술</span>
              <a className="gbtn" href="#skills" aria-label="기술 더보기">
                →
              </a>
            </div>
            <div className="sk-groups">
              {profile.heroSkills.map((g) => (
                <div key={g.group}>
                  <span className="sk-k">{g.group}</span>
                  <div className="row">
                    {g.items.map((item) => (
                      <Tech key={item} name={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 이렇게 일해요: 헤드라인을 뒷받침하는 세 가지 방식과 근거 수치. 첫 장은 파랑, 셋째 장은 검정 */}
          <div className="ways">
            {how.map((h, i) => (
              <div key={h.title} className={`card way ${["pt", "", "ink"][i]}`}>
                <div>
                  <div className="k">
                    <span className="dot" />
                    이렇게 일해요 {i + 1} · {h.k}
                  </div>
                  <h3 className="way-title">{h.title}</h3>
                  <p className="way-text">{h.text}</p>
                </div>
                {/* 첫 근거는 크게, 나머지는 작은 줄로 */}
                <dl className="way-ev">
                  {h.evidence.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="changes" title="NUMBERS" hint="올리거나 누르면 근거가 보여요">
        <div className="nums">
          {/* 대표 성과(top)를 앞줄에 크게 둡니다. */}
          {[...changes.filter((c) => c.top), ...changes.filter((c) => !c.top)].map((c) => (
            <div key={c.label} className={c.top ? "num top" : "num"} tabIndex={0}>
              <div className="flip">
                <div className="face front">
                  <s>{c.before}</s>
                  <b>{c.after}</b>
                </div>
                <div className="face back">
                  {c.back[0]}
                  <br />
                  {c.back[1]}
                  <Link href={projectHref(c.project)}>프로젝트 보기 →</Link>
                </div>
              </div>
              <p>{c.short ?? c.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="PROJECT">
        {/* 고른 분류만 남기는 일은 globals.css 의 :has 규칙이 합니다. */}
        <div className="filters" role="radiogroup" aria-label="프로젝트 분류">
          {[
            ["all", "전체"],
            ["web", "웹"],
            ["app", "앱"],
            ["tool", "사내"],
          ].map(([value, label]) => (
            <label key={value}>
              <input type="radio" name="cat" value={value} defaultChecked={value === "all"} />
              {label}
            </label>
          ))}
        </div>
        <div className="plist">
          {projects.map((p) => (
            <Link key={p.id} href={projectHref(p.id)} id={p.id} className="jcard" data-cat={p.card.cat}>
              <span className="gbtn gbtn-abs-top" aria-hidden="true">
                →
              </span>
              <div className="jc-top">
                {p.card.labels.map((l) => (
                  <span key={l} className={`kw ${kw[l] ?? ""}`}>
                    {l}
                  </span>
                ))}
              </div>
              {/* 상세 페이지의 제목과 같은 name 이라, 이동할 때 제목이 그 자리로 이어집니다. */}
              <ViewTransition name={`project-title-${p.id}`} share="morph" default="none">
                <h3 className="w-fit">{p.title}</h3>
              </ViewTransition>
              <div className="jc-date">{p.period.split(" · ")[0]}</div>
              <p>{p.card.desc}</p>
              <div className="jc-result">
                <span>{p.card.bigLabel}</span>
                <Big parts={p.card.big} />
              </div>
              <div className="jc-tags">
                {p.card.tags.map((t) => (
                  <Tech key={t} name={t} className="" />
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="career" title="CAREER">
        {careers.map((c) => (
          <div key={c.company} className="edu-row">
            <span className="when">{c.period}</span>
            <div>
              <h3>
                {c.company} {c.team}
              </h3>
              <p>{c.summary}</p>
              <Link href="/career" className="more-link">
                연혁 보기 →
              </Link>
            </div>
          </div>
        ))}
      </Section>

      {/* 학력 데이터가 있을 때만 보입니다. */}
      {education.length > 0 && (
        <Section id="education" title="EDUCATION">
          {education.map((e) => {
            // "학교 학과" 에서 학교만 제목으로 올립니다.
            const [school, ...major] = e.title.split(" ");
            return (
              <div key={e.title} className="edu-row">
                <span className="when">{e.period}</span>
                <div>
                  <h3>{school}</h3>
                  <p>{[major.join(" "), e.detail].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
            );
          })}
        </Section>
      )}

      <Section id="skills" title="SKILLS">
        <div className="card skills">
          <dl>
            {skills.map((s) => (
              <div key={s.group} className="contents">
                <dt>{s.group}</dt>
                <dd>
                  {s.items.map((item) => (
                    <Tech key={item} name={item} />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="contact" title="CONTACT">
        <div className="collage">
          <a className="card pt" href={`mailto:${profile.email}`}>
            <div className="k">이메일</div>
            <h3>이메일로 연락 주세요</h3>
            <p>{profile.email}</p>
            <span className="gbtn gbtn-abs">→</span>
          </a>
          <a className="card ink" href={profile.github} {...external}>
            <div className="k">GitHub</div>
            <h3>코드도 보러 오세요</h3>
            <p>{githubText}</p>
            <span className="gbtn gbtn-abs">→</span>
          </a>
        </div>
      </Section>

      <footer className="foot">
        © {new Date().getFullYear()} {profile.name}.
      </footer>
    </PageShell>
  );
}
