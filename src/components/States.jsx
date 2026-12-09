import Button from "./Button";

export function LoadingGrid() {
  return (
    <div className="product-grid" role="status" aria-label="Memuat produk">
      {[1, 2, 3].map((x) => (
        <div className="skeleton" key={x}>
          <div />
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

export function Message({ icon: Icon, title, text, action, onAction }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={34} />}
      <h3>{title}</h3>
      <p>{text}</p>
      {action && (
        <Button variant="secondary" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
}
