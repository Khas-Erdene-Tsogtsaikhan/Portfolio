export default function TimelineRow({ id, date, title, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`timeline-row ${selected ? "is-selected" : ""}`}
      onClick={() => onSelect?.(id)}
    >
      <span className="timeline-date">{date}</span>
      <span className="timeline-divider" />
      <span className="timeline-title">{title}</span>
    </button>
  );
}