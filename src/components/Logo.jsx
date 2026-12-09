export default function Logo({ light = false }) {
  return (
    <div className="logo">
      <div className="logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div>
        <strong className={light ? "text-white" : "text-navy"}>CENTRAL ALUMINIUM</strong>
        <small className={light ? "text-silver" : "text-slate"}>PURWOKERTO</small>
      </div>
    </div>
  );
}
