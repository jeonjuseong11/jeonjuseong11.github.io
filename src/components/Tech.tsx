import { techIcons, techMap } from "@/data/techIcons";

// 기술 이름 한 칸. 아는 이름이면 앞에 아이콘이 붙습니다.
export default function Tech({ name, className = "chip" }: { name: string; className?: string }) {
  const icon = techIcons[techMap[name]];
  if (!icon) return <span className={className}>{name}</span>;
  return (
    <span className={`${className} has-ic`}>
      <svg className="tic" viewBox="0 0 24 24" aria-hidden="true">
        <path fill={`#${icon[1]}`} d={icon[0]} />
      </svg>
      {name}
    </span>
  );
}
