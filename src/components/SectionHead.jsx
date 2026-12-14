import Reveal from './Reveal.jsx';

export default function SectionHead({ index, label, title, lead }) {
  return (
    <Reveal className="section-head">
      <div className="label">
        <span className="idx">§{index}</span> {label}
      </div>
      <div>
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </Reveal>
  );
}
