export default function BlueprintGrid({ variant = 'dark' }) {
  return (
    <div className={`blueprint-grid blueprint-${variant}`} aria-hidden="true">
      <div className="bp-cols">
        <span className="bp-line" />
        <span className="bp-line" />
        <span className="bp-line" />
        <span className="bp-line" />
        <span className="bp-line" />
      </div>
      <div className="bp-orbit bp-orbit-lg" />
      <div className="bp-orbit bp-orbit-sm" />
    </div>
  );
}
