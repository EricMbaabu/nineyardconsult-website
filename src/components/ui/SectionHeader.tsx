interface SectionHeaderProps {
  tag: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
}

export function SectionHeader({ tag, title, lead, center = false }: SectionHeaderProps) {
  return (
    <div className={`section-header rv${center ? " center" : ""}`}>
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
