// 대표 수치. 홀수 번째 조각(단위 등)은 작게 나옵니다. 예: ["−81", "%"]
export default function Big({ parts }: { parts: string[] }) {
  return <b>{parts.map((t, i) => (i % 2 ? <small key={i}>{t}</small> : t))}</b>;
}
