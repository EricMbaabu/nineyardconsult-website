import { HERO_STATS } from "@/lib/constants";

export function StatsBar() {
  return (
    <div className="stats-bar">
      {HERO_STATS.map((stat) => (
        <div className="stat" key={stat.label}>
          <span className="stat-number gradient-text">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
