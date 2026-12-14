// f(ai) — Farhan Abid Ivan, written as a function of AI.
export default function Logo({ label = 'Farhan Abid Ivan' }) {
  return (
    <span className="logo" aria-label={label} role="img">
      <span className="logo__f" aria-hidden="true">f</span>
      <span className="logo__arg" aria-hidden="true">
        (<b>ai</b>)
      </span>
    </span>
  );
}
